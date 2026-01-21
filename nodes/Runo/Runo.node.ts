import { INodeType, INodeTypeDescription } from 'n8n-workflow';

export class Runo implements INodeType {
	description: INodeTypeDescription = {
		// Basic node details will go here
		displayName: 'Runo CRM',
		name: 'runo',
		icon: 'file:runo.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Get data from Runo API',
		defaults: {
			name: 'Runo CRM',
		},
		usableAsTool: true,
		inputs: ['main'],
		outputs: ['main'],
		credentials: [
			{
				name: 'runoApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://api.runo.in/v1',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			/* =======================
			   RESOURCE
			======================= */
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'User',
						value: 'user',
					},
				],
				default: 'user',
			},

			/* =======================
			   OPERATION
			======================= */

			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['user'],
					},
				},
				options: [
					{
						name: 'Get Many',
						value: 'getMany',
						action: 'Get many users',
						description: 'Fetch all users of your company',
						routing: {
							request: {
								method: 'GET',
								url: '/user',
							},
						},
					},
				],
				default: 'getMany',
			},
		],
	};
}
