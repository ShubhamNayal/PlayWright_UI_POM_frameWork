/* eslint-disable no-console */

/**
 * Tiny, dependency-free logger with log levels and timestamps.
 * Output is attached to Playwright's stdout so it shows up in CI logs and
 * the HTML report's attachments.
 */
type LogLevel = 'INFO' | 'STEP' | 'WARN' | 'ERROR';

function timestamp(): string {
  return new Date().toISOString();
}

function write(level: LogLevel, message: string): void {
  console.log(`[${timestamp()}] [${level}] ${message}`);
}

export const logger = {
  info: (message: string) => write('INFO', message),
  step: (message: string) => write('STEP', message),
  warn: (message: string) => write('WARN', message),
  error: (message: string) => write('ERROR', message),
};
