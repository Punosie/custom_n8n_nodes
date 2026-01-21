import { ICredentialType, INodeProperties, IHttpRequestMethods } from 'n8n-workflow';

import type { Icon } from 'n8n-workflow';

export class RunoApi implements ICredentialType {
	name = 'runoApi';
	displayName = 'Runo CRM API';
	icon: Icon = 'file:runo.svg';

	documentationUrl =
		'https://docs.n8n.io/integrations/creating-nodes/build/declarative-style-node/';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
		},
	];

	authenticate = {
		type: 'generic' as const,
		properties: {
			headers: {
				'Auth-Key': '={{$credentials.apiKey}}',
			},
		},
	};

	test = {
		request: {
			baseURL: 'https://api.runo.in/v1',
			url: '/user',
			method: 'GET' as IHttpRequestMethods,
		},
	};
}
