const { test, expect } = require('@playwright/test');

test('tasks, Markdown series, storage, and CSV work in a desktop browser', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: '安排今天，也安排以后。' })).toBeVisible();

  await page.locator('#prompt').fill('跨平台冒烟任务 25 分钟');
  await page.locator('#add').click();
  const task = page.locator('.task').filter({ hasText: '跨平台冒烟任务' });
  await expect(task).toBeVisible();
  await task.locator('.duration-input').fill('35');
  await task.locator('.duration-input').press('Tab');
  await expect(task.locator('.duration-input')).toHaveValue('35');

  await page.reload();
  await expect(page.locator('.task').filter({ hasText: '跨平台冒烟任务' })).toBeVisible();
  await expect(page.locator('.task .duration-input')).toHaveValue('35');

  await page.locator('#mdFile').setInputFiles({
    name: 'plan.md',
    mimeType: 'text/markdown',
    buffer: Buffer.from('# 今日计划\n- Markdown 导入冒烟任务 40 分钟\n', 'utf8'),
  });
  await expect(page.locator('#mdModal')).toHaveClass(/show/);
  await expect(page.locator('#mdPreview')).toContainText('Markdown 导入冒烟任务');
  await page.locator('#mdConfirm').click();
  await expect(page.locator('.taskname').filter({ hasText: 'Markdown 导入冒烟任务' })).toBeVisible();

  await page.locator('#seriesNew').click();
  await page.locator('#seriesTitle').fill('Markdown 系列冒烟检查');
  await page.locator('#seriesMdFile').setInputFiles({
    name: 'series.md',
    mimeType: 'text/markdown',
    buffer: Buffer.from('# Markdown 系列冒烟检查\n\n- [ ] 第一步：准备资料 15分\n- [ ] 第二步：整理结果 20分\n', 'utf8'),
  });
  await expect(page.locator('#seriesPreview')).toContainText('准备资料');
  await expect(page.locator('#seriesStepCount')).toContainText('2 个步骤');
  await page.locator('#seriesCreate').click();
  await expect(page.locator('#seriesList')).toContainText('Markdown 系列冒烟检查');

  await page.reload();
  await expect(page.locator('#seriesList')).toContainText('Markdown 系列冒烟检查');
  await expect(page.locator('.taskname').filter({ hasText: 'Markdown 导入冒烟任务' })).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await page.locator('#export').click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/^每日计划-\d{4}-\d{2}-\d{2}\.csv$/);
});
