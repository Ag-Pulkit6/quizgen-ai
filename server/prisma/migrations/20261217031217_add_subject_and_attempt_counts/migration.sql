-- AlterTable
ALTER TABLE "Quiz" ADD COLUMN     "subject" TEXT NOT NULL DEFAULT 'General Knowledge';

-- AlterTable
ALTER TABLE "QuizAttempt" ADD COLUMN     "correctCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "incorrectCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "unansweredCount" INTEGER NOT NULL DEFAULT 0;
