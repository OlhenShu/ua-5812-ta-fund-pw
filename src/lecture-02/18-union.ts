type BrowserName = 'chromium' | 'firefox' | 'webkit';

function getChannelLabel(browser: BrowserName): string {
  if (browser === 'chromium') {
    return 'Chrome / Edge engine';
  }
  if (browser === 'firefox') {
    return 'Gecko engine';
  }
  return 'Safari engine';
}

console.log(getChannelLabel('firefox'));
console.log(getChannelLabel('webkit'));
