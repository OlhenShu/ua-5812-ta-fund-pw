type EcoNews = {
  title: string;
  tags: string[];
  author: {
    name: string;
    email: string;
  };
  source?: string;
};

const news: EcoNews = {
  title: 'Sorting waste at home',
  tags: ['education', 'events'],
  author: { name: 'Olena', email: 'olena@greencity.ua' },
};

console.log(news.author.name, news.tags.length, news.source?.toUpperCase());
