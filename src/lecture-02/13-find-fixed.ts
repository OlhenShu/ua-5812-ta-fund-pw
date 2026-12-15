const tags: string[] = ['@smoke', '@regression'];
const uiTag = tags.find((tag) => tag === '@ui');

if (uiTag !== undefined) {
  console.log(uiTag.length);
} else {
  console.log('tag @ui not found');
}
