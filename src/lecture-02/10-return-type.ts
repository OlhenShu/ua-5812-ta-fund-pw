function getRetries(isCi: boolean): number {
  if (isCi) {
    return 2;
  }
  return '0';
}
