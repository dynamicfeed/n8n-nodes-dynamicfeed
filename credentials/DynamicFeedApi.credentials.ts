import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class DynamicFeedApi implements ICredentialType {
	name = 'dynamicFeedApi';

	displayName = 'Dynamic Feed API';

	documentationUrl = 'https://dynamicfeed.ai';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			description:
				'Your Dynamic Feed API key, sent as the X-API-Key header. Only needed for the key-gated operations (Current Weather, Weather Forecast, Earthquakes, Reality Check, CVE / Vulnerability Check). The signed /v1 operations (Nearby Hazards, Parametric Attest, Signed Receipt) are keyless. Get a free key at https://dynamicfeed.ai.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'X-API-Key': '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://dynamicfeed.ai',
			url: '/weather',
			qs: {
				city: 'Sydney',
			},
		},
	};
}
