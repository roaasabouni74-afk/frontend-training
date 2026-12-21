const courseTitle: string = 'TypeScript Basics';
const completedTasks: number = 5;
const isReadyForTs: boolean = true;

const scores: number[] = [90, 85, 95];
const tags: ReadonlyArray<string> = ['ts', 'strict'];
const userTuple: [number, string, boolean] = [1, 'Khadija', true];

// unknown آمن أكثر من any لأننا نتحقق من النوع قبل الاستخدام
const apiPayload: unknown = { count: 10 };

const getPayloadCount = (input: unknown): number => {
  if (
    typeof input === 'object' &&
    input !== null &&
    'count' in input &&
    typeof (input as { count: unknown }).count === 'number'
  ) {
    return (input as { count: number }).count;
  }
  return 0;
};

export {
  courseTitle,
  completedTasks,
  isReadyForTs,
  scores,
  tags,
  userTuple,
  apiPayload,
  getPayloadCount,
};
