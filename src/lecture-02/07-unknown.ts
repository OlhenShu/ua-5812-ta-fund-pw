function getTitle(data: unknown): string {
  if (typeof data === 'object' && data !== null && 'title' in data && typeof data.title === 'string') {
    return data.title;
  }
  return 'NO TITLE';
}

console.log(getTitle(JSON.parse('{"title": "Eco news"}')));
console.log(getTitle(JSON.parse('{"titel": "Eco news"}')));
