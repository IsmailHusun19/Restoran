const assert = require('assert');

Feature('Liking Restoran');

Before(({ I }) => {
  I.amOnPage('/#/Favorit');
});

Scenario('Like And Unlike', async ({ I }) => {
  I.amOnPage('/');

  I.seeElement('.name');
  const firstRestoran = locate('.name').first();
  const firstRestoranTitle = await I.grabTextFrom(firstRestoran);
  I.click(firstRestoran);

  I.seeElement('#btnLike');
  I.click('#btnLike');

  I.amOnPage('/#/Favorit');
  I.seeElement('#content');
  const likedRestoranTitle = await I.grabTextFrom('.name');

  assert.strictEqual(firstRestoranTitle, likedRestoranTitle);

  I.seeElement('#favorit');
  I.click('#favorit');

  I.seeElement('.name');
  const favoritedRestoran = locate('.name').first();
  const favoritedRestoranTitle = await I.grabTextFrom(favoritedRestoran);

  I.click(favoritedRestoran);

  I.seeElement('#btnLike');
  I.click('#btnLike');

  I.seeElement('#favorit');
  I.click('#favorit');

  I.dontSee(favoritedRestoranTitle);
});
