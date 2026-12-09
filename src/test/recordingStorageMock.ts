export function createRecordingStorageMock(overrides = {}) {
  return {
    beginRecordingSegment: jest.fn().mockResolvedValue(undefined),
    clearSavedRecording: jest.fn().mockResolvedValue(undefined),
    closeActiveRecordingSegment: jest.fn().mockResolvedValue(undefined),
    createRecordingSession: jest.fn().mockResolvedValue(undefined),
    flushRecordingWrites: jest.fn().mockResolvedValue(undefined),
    getRecordingStorageEstimate: jest.fn().mockResolvedValue(null),
    getRecordingStoragePreflight: jest
      .fn()
      .mockResolvedValue({ allowed: true }),
    loadSavedRecording: jest.fn().mockResolvedValue(null),
    saveRecordingFragment: jest.fn().mockResolvedValue(undefined),
    updateRecordingSession: jest.fn().mockResolvedValue(undefined),
    ...overrides,
  };
}
