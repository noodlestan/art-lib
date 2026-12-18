import type { OperationsLog } from '@art-lib/operations';
import { vi } from 'vitest';

/** @mocks the operations log API */
export function createOperationsLogMock(): OperationsLog {
	return {
		log: vi.fn(),
		all: vi.fn(),
		since: vi.fn(),
		latest: vi.fn(),
	};
}
