const tags: string[] = ['@smoke', '@regression'];
const uiTag = tags.find((tag) => tag === '@ui');
console.log(uiTag?.length);
