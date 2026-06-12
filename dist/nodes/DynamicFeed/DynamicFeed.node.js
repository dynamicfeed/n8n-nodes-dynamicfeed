"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DynamicFeed = void 0;
class DynamicFeed {
    constructor() {
        this.description = {
            displayName: 'Dynamic Feed',
            name: 'dynamicFeed',
            icon: 'file:dynamicfeed.svg',
            group: ['transform'],
            version: 1,
            subtitle: '={{$parameter["operation"]}}',
            description: 'Live, verifiable data for AI workflows from dynamicfeed.ai — weather, earthquakes, hazards, CVEs, reality checks and Ed25519-signed attestations/receipts',
            defaults: {
                name: 'Dynamic Feed',
            },
            usableAsTool: true,
            inputs: ['main'],
            outputs: ['main'],
            credentials: [
                {
                    name: 'dynamicFeedApi',
                    required: false,
                },
            ],
            requestDefaults: {
                baseURL: 'https://dynamicfeed.ai',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
            },
            properties: [
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    options: [
                        {
                            name: 'Current Weather',
                            value: 'currentWeather',
                            action: 'Get current weather for a city',
                            description: 'Live temperature, wind, humidity and conditions for any city (requires API key)',
                            routing: {
                                request: {
                                    method: 'GET',
                                    url: '/weather',
                                },
                            },
                        },
                        {
                            name: 'CVE / Vulnerability Check',
                            value: 'cveCheck',
                            action: 'Check a package or CVE for vulnerabilities',
                            description: 'Search recent security advisories by package name or CVE/GHSA ID (requires API key)',
                            routing: {
                                request: {
                                    method: 'GET',
                                    url: '/advisories',
                                },
                            },
                        },
                        {
                            name: 'Earthquakes',
                            value: 'earthquakes',
                            action: 'Get recent earthquakes',
                            description: 'Recent earthquakes worldwide (USGS) with magnitude, depth and impact alerts (requires API key)',
                            routing: {
                                request: {
                                    method: 'GET',
                                    url: '/earthquakes',
                                },
                            },
                        },
                        {
                            name: 'Nearby Hazards',
                            value: 'nearbyHazards',
                            action: 'Scan live hazards near a location',
                            description: 'Ed25519-signed scan of live hazards around a point — earthquakes, wildfires, storms, disasters (keyless)',
                            routing: {
                                request: {
                                    method: 'GET',
                                    url: '/v1/nearby',
                                },
                            },
                        },
                        {
                            name: 'Parametric Attest',
                            value: 'parametricAttest',
                            action: 'Attest a parametric trigger',
                            description: 'Ed25519-signed MET / NOT-MET attestation of “metric op threshold” at a location, against the live measurement (keyless)',
                            routing: {
                                request: {
                                    method: 'GET',
                                    url: '/v1/attest',
                                },
                            },
                        },
                        {
                            name: 'Reality Check',
                            value: 'realityCheck',
                            action: 'Fact check a claim against live data',
                            description: 'Verify a statement against live data — verdict + current value + source (requires API key)',
                            routing: {
                                request: {
                                    method: 'GET',
                                    url: '/reality-check',
                                },
                            },
                        },
                        {
                            name: 'Signed Receipt',
                            value: 'signedReceipt',
                            action: 'Sign a JSON payload into a receipt',
                            description: 'Wrap any JSON in a timestamped, Ed25519-signed compliance receipt (keyless)',
                            routing: {
                                request: {
                                    method: 'POST',
                                    url: '/v1/receipt',
                                },
                            },
                        },
                        {
                            name: 'Weather Forecast',
                            value: 'weatherForecast',
                            action: 'Get a weather forecast',
                            description: 'Multi-day forecast (up to 16 days) for any city (requires API key)',
                            routing: {
                                request: {
                                    method: 'GET',
                                    url: '/forecast',
                                },
                            },
                        },
                    ],
                    default: 'nearbyHazards',
                },
                {
                    displayName: 'City',
                    name: 'city',
                    type: 'string',
                    required: true,
                    default: '',
                    placeholder: 'e.g. Sydney',
                    description: 'City name (geocoded server-side), e.g. London, Tokyo, New York',
                    displayOptions: {
                        show: {
                            operation: ['currentWeather', 'weatherForecast'],
                        },
                    },
                    routing: {
                        send: {
                            type: 'query',
                            property: 'city',
                        },
                    },
                },
                {
                    displayName: 'Days',
                    name: 'days',
                    type: 'number',
                    typeOptions: {
                        minValue: 1,
                        maxValue: 16,
                    },
                    default: 7,
                    description: 'How many days of forecast to return (1–16)',
                    displayOptions: {
                        show: {
                            operation: ['weatherForecast'],
                        },
                    },
                    routing: {
                        send: {
                            type: 'query',
                            property: 'days',
                        },
                    },
                },
                {
                    displayName: 'Minimum Magnitude',
                    name: 'minMagnitude',
                    type: 'number',
                    typeOptions: {
                        minValue: 0,
                        maxValue: 10,
                    },
                    default: 2.5,
                    description: 'Only return earthquakes at or above this magnitude',
                    displayOptions: {
                        show: {
                            operation: ['earthquakes'],
                        },
                    },
                    routing: {
                        send: {
                            type: 'query',
                            property: 'min_magnitude',
                        },
                    },
                },
                {
                    displayName: 'Limit',
                    name: 'limit',
                    type: 'number',
                    typeOptions: {
                        minValue: 1,
                    },
                    default: 50,
                    description: 'Max number of results to return',
                    displayOptions: {
                        show: {
                            operation: ['earthquakes'],
                        },
                    },
                    routing: {
                        send: {
                            type: 'query',
                            property: 'limit',
                        },
                    },
                },
                {
                    displayName: 'Latitude',
                    name: 'lat',
                    type: 'number',
                    typeOptions: {
                        minValue: -90,
                        maxValue: 90,
                    },
                    required: true,
                    default: 0,
                    description: 'Latitude of the point to evaluate (decimal degrees)',
                    displayOptions: {
                        show: {
                            operation: ['nearbyHazards', 'parametricAttest'],
                        },
                    },
                    routing: {
                        send: {
                            type: 'query',
                            property: 'lat',
                        },
                    },
                },
                {
                    displayName: 'Longitude',
                    name: 'lon',
                    type: 'number',
                    typeOptions: {
                        minValue: -180,
                        maxValue: 180,
                    },
                    required: true,
                    default: 0,
                    description: 'Longitude of the point to evaluate (decimal degrees)',
                    displayOptions: {
                        show: {
                            operation: ['nearbyHazards', 'parametricAttest'],
                        },
                    },
                    routing: {
                        send: {
                            type: 'query',
                            property: 'lon',
                        },
                    },
                },
                {
                    displayName: 'Radius (Km)',
                    name: 'radiusKm',
                    type: 'number',
                    typeOptions: {
                        minValue: 1,
                        maxValue: 20000,
                    },
                    default: 500,
                    description: 'Scan radius around the point, in kilometres',
                    displayOptions: {
                        show: {
                            operation: ['nearbyHazards'],
                        },
                    },
                    routing: {
                        send: {
                            type: 'query',
                            property: 'radius_km',
                        },
                    },
                },
                {
                    displayName: 'Claim',
                    name: 'claim',
                    type: 'string',
                    required: true,
                    default: '',
                    placeholder: 'e.g. BTC is $90,000',
                    description: 'A statement to verify against live data — prices, market hours, software versions, service status',
                    displayOptions: {
                        show: {
                            operation: ['realityCheck'],
                        },
                    },
                    routing: {
                        send: {
                            type: 'query',
                            property: 'claim',
                        },
                    },
                },
                {
                    displayName: 'Package or CVE ID',
                    name: 'packageOrCve',
                    type: 'string',
                    required: true,
                    default: '',
                    placeholder: 'e.g. lodash or CVE-2021-44228',
                    description: 'A package name or a CVE/GHSA ID to match against recent security advisories',
                    displayOptions: {
                        show: {
                            operation: ['cveCheck'],
                        },
                    },
                    routing: {
                        send: {
                            type: 'query',
                            property: 'q',
                        },
                    },
                },
                {
                    displayName: 'Limit',
                    name: 'limit',
                    type: 'number',
                    typeOptions: {
                        minValue: 1,
                    },
                    default: 50,
                    description: 'Max number of results to return',
                    displayOptions: {
                        show: {
                            operation: ['cveCheck'],
                        },
                    },
                    routing: {
                        send: {
                            type: 'query',
                            property: 'limit',
                        },
                    },
                },
                {
                    displayName: 'Metric',
                    name: 'metric',
                    type: 'options',
                    options: [
                        {
                            name: 'Feels Like (°C)',
                            value: 'feels_like_c',
                        },
                        {
                            name: 'Precipitation (Mm)',
                            value: 'precipitation_mm',
                        },
                        {
                            name: 'Temperature (°C)',
                            value: 'temperature_c',
                        },
                        {
                            name: 'Wind Speed (Km/h)',
                            value: 'wind_kmh',
                        },
                    ],
                    default: 'wind_kmh',
                    description: 'The live measurement to evaluate the trigger against',
                    displayOptions: {
                        show: {
                            operation: ['parametricAttest'],
                        },
                    },
                    routing: {
                        send: {
                            type: 'query',
                            property: 'metric',
                        },
                    },
                },
                {
                    displayName: 'Operator',
                    name: 'op',
                    type: 'options',
                    options: [
                        {
                            name: 'Greater Than (>)',
                            value: 'gt',
                        },
                        {
                            name: 'Greater Than or Equal (≥)',
                            value: 'gte',
                        },
                        {
                            name: 'Less Than (<)',
                            value: 'lt',
                        },
                        {
                            name: 'Less Than or Equal (≤)',
                            value: 'lte',
                        },
                    ],
                    default: 'gte',
                    description: 'How to compare the live measurement to the threshold',
                    displayOptions: {
                        show: {
                            operation: ['parametricAttest'],
                        },
                    },
                    routing: {
                        send: {
                            type: 'query',
                            property: 'op',
                        },
                    },
                },
                {
                    displayName: 'Threshold',
                    name: 'threshold',
                    type: 'number',
                    required: true,
                    default: 0,
                    description: 'The trigger threshold, in the metric’s unit (km/h, °C or mm). The response is a signed MET / NOT-MET record.',
                    displayOptions: {
                        show: {
                            operation: ['parametricAttest'],
                        },
                    },
                    routing: {
                        send: {
                            type: 'query',
                            property: 'threshold',
                        },
                    },
                },
                {
                    displayName: 'Data (JSON)',
                    name: 'data',
                    type: 'json',
                    required: true,
                    default: '{\n  "claim": "example claim to sign"\n}',
                    description: 'Arbitrary JSON to wrap in a timestamped, Ed25519-signed compliance receipt — provable evidence of what was asserted, and when',
                    displayOptions: {
                        show: {
                            operation: ['signedReceipt'],
                        },
                    },
                    routing: {
                        send: {
                            type: 'body',
                            property: 'data',
                            value: '={{ typeof $value === "string" ? JSON.parse($value) : $value }}',
                        },
                    },
                },
            ],
        };
    }
}
exports.DynamicFeed = DynamicFeed;
//# sourceMappingURL=DynamicFeed.node.js.map