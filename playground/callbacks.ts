function loadLater(label: string, ms: number, done: (label: string) => void): void {
  setTimeout(() => done(label), ms);
}

loadLater('Eco news', 100, (news) => {
  console.log('1:', news);
  loadLater('Events', 100, (events) => {
    console.log('2:', events);
    loadLater('Places', 100, (places) => {
      console.log('3:', places);
    });
  });
});
console.log('loading started');
