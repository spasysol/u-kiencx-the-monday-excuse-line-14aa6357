const LINE =
  "My calendar synced, my alarms synced, my will to work did not sync. It is still stuck on Sunday somewhere between the couch and the fridge.";
const MAX_CHARS = 140;

function validate(line: string): string {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
  return line;
}

function main(): void {
  try {
    console.log(validate(LINE));
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}

main();
