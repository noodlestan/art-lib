import type { LoggerAPI } from '@art-lib/logger';
import { vi } from 'vitest';

/** @mocks the logger the operations log forwards to */
export function createLoggerMock(): LoggerAPI {
	return {
		log: vi.fn(),
		setOutputMode: vi.fn(),
	};
}
