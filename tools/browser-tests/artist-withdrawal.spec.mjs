import {test,expect} from '@playwright/test';

test('public directory excludes withdrawn artist and release listings',async({page})=>{
 test.skip((process.env.BROWSER_SITE_KEY||'records')!=='records','Label roster is owned by the public Artanrecords website.');
 await page.addInitScript(()=>localStorage.setItem('artanrecords-preferences',JSON.stringify({choice:'allow',version:1,expires:Date.now()+86400000})));
 await page.route('**/rest/v1/studio_artist_pages*',route=>route.fulfill({json:[]}));
 await page.goto('/artists/');
 await expect(page.getByRole('heading',{name:'Artist directory',exact:true})).toBeVisible();
 await expect(page.getByText('No artists are currently listed.',{exact:false})).toBeVisible();
 await expect(page.locator('main a[href="/artandavoodi/"]')).toHaveCount(0);
 await page.goto('/releases/');
 await expect(page.locator('main a[href^="/releases/"]')).toHaveCount(0);
 for(const route of ['/artandavoodi/','/artists/artan-davoodi/','/artists/artandavoodi/']){
  await page.goto(route);
  await expect(page.getByRole('status',{name:'Loading Artanrecords',exact:true})).toBeHidden();
  await expect(page.locator('body')).toHaveClass(/page-404/);
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content','noindex,follow');
  await expect(page.locator('[data-artist-name]')).toHaveCount(0);
 }
 await page.goto('/about/');
 await page.getByRole('tab',{name:'Leadership',exact:true}).click();
 await expect(page.getByText('Artan Davoodi',{exact:true}).first()).toBeVisible();
 expect(await page.locator('body').evaluate(node=>node.scrollWidth<=innerWidth)).toBe(true);
});
