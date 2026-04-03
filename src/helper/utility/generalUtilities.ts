import { Page, Locator, expect, FrameLocator } from '@playwright/test';

import path from 'path';
import fs from 'fs';
import { parse } from 'csv-parse/sync';
import * as XLSX from 'xlsx';

export class Utility {
  constructor(private page: Page) {}

  async clickElement(locator: Locator): Promise<void> { 
    await locator.click();
  }

  async fillInput(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  async assertVisibility(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }

  async navigateTo(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async uploadFile(locator: Locator, filePath: string): Promise<void> {
    await locator.setInputFiles(filePath);
  }

  async downloadFile(locator: Locator, savePath: string): Promise<void> {
    const downloadPromise = this.page.waitForEvent('download');
    await this.clickElement(locator);
    const download = await downloadPromise;
    const fileName = download.suggestedFilename();
    const filePath = path.join(savePath, fileName);
    await download.saveAs(filePath);
  }

  async acceptAlert(locator: Locator): Promise<void> {
    this.page.once('dialog', dialog => dialog.accept());
    await locator.click();
  }

  async dismissAlert(locator: Locator): Promise<void> {
    this.page.once('dialog', dialog => dialog.dismiss());
    await locator.click();
  }

  async assertText(locator: Locator, expectedText: string): Promise<void> {
    await expect(locator).toHaveText(expectedText);
  }

  async assertVisualComparison(): Promise<void> {
    await expect(this.page).toHaveScreenshot();
  }

  parseCsv<T>(filePath: string): T[] {
    const content = fs.readFileSync(filePath);
    return parse(content, {
      columns: true,
      skip_empty_lines: true,
    }) as T[];
  }

  parseExcel<T>(filePath: string): T[] {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    return XLSX.utils.sheet_to_json<T>(worksheet, { defval: '' });
  }

  parseJson<T>(filePath: string): T {
    const rawData = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(rawData) as T;
  }

  async fastForward(duration: string | number): Promise<void> {
    await this.page.clock.install();
    await this.page.clock.fastForward(duration);
  }

  async waitForNewTab(triggerLocator: Locator): Promise<Page> {
    const pagePromise = this.page.context().waitForEvent('page');
    await triggerLocator.click();
    const newPage = await pagePromise;
    await newPage.waitForLoadState();
    return newPage;
  }

  getFrame(frameSelector: string): FrameLocator {
    return this.page.frameLocator(frameSelector);
  }

}