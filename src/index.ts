import { checkAuth } from './lib/auth';
import { createCard } from './lib/create';
import { RequestData } from './lib/types';

export default {
	async fetch(request, env, ctx): Promise<Response> {
		try {
			await checkAuth();

			// Get the data from the request made to the worker

			const formJson: RequestData = await request.json();

			// Calculate a week from now
			const nextWeek = new Date();
			nextWeek.setDate(nextWeek.getDate() + 7);
			// If we don't have any information about the due date set it to a week from now
			if (!formJson.due_on || formJson.due_on.length === 0) {
				// Only take the data that we need
				formJson.due_on = nextWeek.toISOString().slice(0, 10);
			}

      await createCard(formJson);

			return new Response('Card created successfully', { status: 200 });
		} catch (e: any) {
			return new Response('Error occurred: ' + e.message, { status: 500 });
		}
	},
} satisfies ExportedHandler<Env>;
