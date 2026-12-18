import type { OperationSuccess } from '@art-lib/operations';

import type { OperationFixtureData } from './types.js';

export function makeSuccessOperationFixture(
	ts = 1_000,
	finishedTs = 1_050,
): OperationSuccess<OperationFixtureData> {
	return {
		operation: 'pull',
		ts,
		finishedTs,
		outcome: 'success',
		data: { branch: 'main' },
		text: () => 'from origin/main',
		timing: () => finishedTs - ts,
	};
}
