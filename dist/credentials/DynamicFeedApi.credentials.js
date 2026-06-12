"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DynamicFeedApi = void 0;
class DynamicFeedApi {
    constructor() {
        this.name = 'dynamicFeedApi';
        this.displayName = 'Dynamic Feed API';
        this.documentationUrl = 'https://dynamicfeed.ai';
        this.properties = [
            {
                displayName: 'API Key',
                name: 'apiKey',
                type: 'string',
                typeOptions: { password: true },
                default: '',
                description: 'Your Dynamic Feed API key, sent as the X-API-Key header. Only needed for the key-gated operations (Current Weather, Weather Forecast, Earthquakes, Reality Check, CVE / Vulnerability Check). The signed /v1 operations (Nearby Hazards, Parametric Attest, Signed Receipt) are keyless. Get a free key at https://dynamicfeed.ai.',
            },
        ];
        this.authenticate = {
            type: 'generic',
            properties: {
                headers: {
                    'X-API-Key': '={{$credentials.apiKey}}',
                },
            },
        };
        this.test = {
            request: {
                baseURL: 'https://dynamicfeed.ai',
                url: '/weather',
                qs: {
                    city: 'Sydney',
                },
            },
        };
    }
}
exports.DynamicFeedApi = DynamicFeedApi;
//# sourceMappingURL=DynamicFeedApi.credentials.js.map