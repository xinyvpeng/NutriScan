# NutriScan Food Recognition Enhancement Design

**Date:** 2026-04-04  
**Status:** Approved  
**Owner:** NutriScan Team

## 1. Overview

Enhance the photo‑based food recognition functionality in NutriScan from a mock implementation to a configurable multi‑provider service. The system will support switching between mock (development), Google Vision, Clarifai, and future providers (e.g., offline ML) via user settings, with secure API‑key storage and graceful error handling.

## 2. Requirements

### 2.1 Functional Requirements
- **FR1:** Users can select a food‑recognition provider in Settings (Mock, Google Vision, Clarifai).
- **FR2:** Provider‑specific API‑key fields appear when a real‑API provider is selected.
- **FR3:** API keys are stored securely using platform‑native secure storage.
- **FR4:** The recognition flow (RecordFood → FoodRecognitionResult) works unchanged for all providers.
- **FR5:** Real‑API providers perform actual network calls; mock provider returns curated test data.
- **FR6:** Network/auth errors are shown to the user with an option to retry or fall back to mock.
- **FR7:** Existing code (RecordFood, FoodRecognitionResult) remains compatible.

### 2.2 Non‑Functional Requirements
- **NFR1:** API keys never logged, never stored in plain text.
- **NFR2:** Recognition latency ≤ 3 seconds for mock, ≤ 10 seconds for real APIs.
- **NFR3:** Graceful degradation: if a real provider fails, the UI offers manual input or mock fallback.
- **NFR4:** Easy to add new providers in the future.

## 3. Architecture

### 3.1 Provider Abstraction Pattern

```
┌─────────────────────────────────────────────────────────────┐
│                    Public API (backward compatible)         │
│  recognizeFoodFromImage(imageUri) → RecognitionResult[]     │
│  getFoodSuggestions(query) → string[]                       │
└─────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────┐
│                    Provider Factory                          │
│  getFoodRecognitionProvider(providerType) → Provider        │
│  • Reads providerType from Redux settings                   │
│  • Retrieves API keys from secure storage                   │
│  • Instantiates the concrete provider                       │
└─────────────────────────────────────────────────────────────┘
                                    │
          ┌─────────────────────────┼─────────────────────────┐
          │                         │                         │
          ▼                         ▼                         ▼
┌─────────────────┐       ┌──────────────────┐       ┌─────────────────┐
│   MockProvider  │       │ GoogleVision     │       │   Clarifai      │
│   • No network  │       │   Provider       │       │   Provider      │
│   • Fixed data  │       │   • REST calls   │       │   • REST calls  │
│   • Fast        │       │   • Vision API   │       │   • Food model  │
└─────────────────┘       └──────────────────┘       └─────────────────┘
```

### 3.2 Data Flow

1. **RecordFood screen** calls `recognizeFoodFromImage(imageUri)`.
2. **Factory** reads `settings.recognitionProvider` and `secureStorage` for API keys.
3. **Concrete provider** executes recognition:
   - Mock: returns predefined results after simulated delay.
   - Google Vision/Clarifai: sends image to external API, maps response to `RecognitionResult[]`.
4. Results passed to **FoodRecognitionResult** screen for selection.
5. User selects a result → navigation to **FoodDetail** with `foodName`.

### 3.3 Key Interfaces

#### `FoodRecognitionProvider` (`src/services/foodRecognition/types.ts`)
```typescript
interface RecognitionResult {
  name: string;        // Localized food name (e.g., "苹果")
  confidence: number;  // 0–1 confidence score
  category: string;    // 'fruits', 'vegetables', 'grains', 'protein', 'dairy'
}

interface FoodRecognitionProvider {
  recognize(imageUri: string): Promise<RecognitionResult[]>;
  getSuggestions?(query: string): Promise<string[]>;
  
  readonly name: string;           // Display name ("Google Vision")
  readonly id: string;             // Internal ID ("google-vision")
  readonly requiresApiKey: boolean;
  readonly supportedPlatforms: ('ios' | 'android' | 'web')[];
}
```

#### Provider Type Union
```typescript
type ProviderType = 'mock' | 'google-vision' | 'clarifai' | 'offline-ml';
```

### 3.4 Extended Settings State (`src/store/slices/settingsSlice.ts`)
```typescript
interface ApiKeyConfig {
  googleVision?: string;
  clarifai?: string;
}

interface SettingsState {
  // Existing fields
  theme: 'light' | 'dark';
  notifications: boolean;
  reminderTime: string;
  unitSystem: 'metric' | 'imperial';
  
  // New recognition settings
  recognitionProvider: ProviderType;
  apiKeys: ApiKeyConfig;  // Redux cache; actual keys stored in secure storage
}
```

### 3.5 Secure Storage Layer (`src/services/secureStorage.ts`)
- **iOS:** `KeychainServices` via `react-native-keychain`
- **Android:** `EncryptedSharedPreferences` via Keystore
- **Web:** `localStorage` with AES‑256 encryption (fallback)
- Keys are stored under `nutriscan_apikey_${providerId}`
- Functions: `setSecureApiKey(providerId, key)`, `getSecureApiKey(providerId)`, `deleteSecureApiKey(providerId)`

## 4. UI Integration

### 4.1 Settings Screen Additions
New section **"食物识别设置"** with:
- **Provider dropdown:** "Mock (测试)", "Google Vision", "Clarifai"
- **Dynamic API‑key input:** shown only when a real‑API provider is selected
- **Test connection button** (optional): validates API key and network reachability
- **Privacy notice:** informs users that images may be sent to external servers (for real APIs)

### 4.2 Configuration Flow
1. User selects provider → Redux updates `recognitionProvider`.
2. If `requiresApiKey` is true, show corresponding text input.
3. On input blur, store key via `secureStorage` and update Redux `apiKeys` cache.
4. Validation: basic format check (non‑empty, no whitespace). Network test on explicit "Test Connection".

### 4.3 Navigation Updates
- Add `FoodRecognitionResult` to the `RecordStack` (currently missing in `App.tsx`).
- Ensure `RecordFood` passes `imageUri` and `results` correctly.

## 5. Error Handling

### 5.1 Provider‑Level Errors
```typescript
class GoogleVisionProvider implements FoodRecognitionProvider {
  async recognize(imageUri: string): Promise<RecognitionResult[]> {
    try {
      // API call...
    } catch (error) {
      if (error.code === 'NETWORK_ERROR') {
        throw new RecognitionError('网络连接失败', 'network');
      }
      if (error.code === 'API_KEY_INVALID') {
        throw new RecognitionError('API密钥无效', 'auth');
      }
      // Development fallback
      console.warn('Google Vision failed, falling back to mock');
      return new MockProvider().recognize(imageUri);
    }
  }
}
```

### 5.2 UI Error States (`RecordFood.tsx`)
- **Loading indicator** during recognition.
- **Alert** for network/auth errors with retry option.
- **Graceful degradation:** If real provider fails, offer "Use mock recognition" or "Enter manually".

## 6. Security & Privacy

### 6.1 API‑Key Security
- Keys are never logged, never stored in plain text.
- Platform‑native secure storage ensures OS‑level protection.
- Keys are only sent to the respective API endpoint (HTTPS).

### 6.2 Image Privacy
- **Real APIs:** Images are transmitted to external servers. A privacy notice is shown in settings.
- **Mock/Offline:** Images stay entirely on device.
- Users must acknowledge data‑usage implications when enabling a real‑API provider.

## 7. Testing Strategy

### 7.1 Unit Tests
- Provider factory returns correct provider instance.
- Mock provider returns consistent, sorted results.
- Secure storage encrypts/decrypts correctly.
- Settings slice reducers update `recognitionProvider` and `apiKeys` properly.

### 7.2 Integration Tests
- Settings UI updates provider selection and shows/hides API‑key fields.
- `RecordFood` → `FoodRecognitionResult` navigation works with mock results.
- Error scenarios display appropriate alerts.

### 7.3 Manual Test Cases
1. **Mock provider:** recognition works offline, returns predefined foods.
2. **Google Vision without API key:** shows error/input field.
3. **Valid API key entered:** recognition attempts real call (requires network).
4. **Network failure:** user sees error with retry/fallback options.
5. **Provider switch:** changing provider in settings immediately affects subsequent recognitions.

## 8. Future Extensibility

### 8.1 Adding a New Provider
1. Implement `FoodRecognitionProvider` interface.
2. Add to `ProviderType` union.
3. Extend factory switch statement.
4. Add provider metadata to a central registry for automatic UI listing.

### 8.2 Offline ML Provider
- Type: `'offline-ml'`
- Requires bundling a TensorFlow Lite model.
- No API key needed; fully on‑device.

### 8.3 Caching Layer
- Cache recognition results by image hash (SHA‑256).
- Configurable TTL in settings (default 24 hours).
- Reduces API calls for repeated images.

## 9. Implementation Phases

**Phase 1 (Core Abstraction)**
- Create provider interface and types.
- Implement `MockProvider` (enhance existing mock).
- Build provider factory and secure‑storage layer.
- Extend settings slice.

**Phase 2 (UI Integration)**
- Update Settings screen with provider dropdown and API‑key inputs.
- Connect UI to Redux and secure storage.
- Add `FoodRecognitionResult` to navigation stack.

**Phase 3 (Real‑API Skeletons)**
- Create `GoogleVisionProvider` and `ClarifaiProvider` skeletons (network calls commented).
- Implement error‑handling and fallback logic.
- Add privacy notices.

**Phase 4 (Testing & Polish)**
- Write unit/integration tests.
- Manual verification of all flows.
- Update documentation.

## 10. Acceptance Criteria

- [ ] Users can select a recognition provider in Settings.
- [ ] API keys are stored securely and survive app restarts.
- [ ] Mock recognition works exactly as before.
- [ ] Real‑API providers show appropriate error messages.
- [ ] The photo‑recognition flow (camera → results → detail) works end‑to‑end.
- [ ] No regression in existing functionality.
- [ ] Code follows existing patterns and conventions.

---

*This design approved by: [User] on 2026‑04‑04*