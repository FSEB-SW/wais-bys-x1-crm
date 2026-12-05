import { expect, test, type Page } from '@playwright/test';

async function open(page: Page, lang: 'en' | 'pt', path = '') {
  await page.addInitScript((l) => localStorage.setItem('wais-x1-crm:lang', l), lang);
  await page.goto(`/#/${path}`);
}

test('mostra o aviso de versão didática nas duas línguas', async ({ page }) => {
  await open(page, 'en');
  await expect(page.getByTestId('teaching-warning')).toHaveText(/Teaching version\. Do not use with real data\./);
  await page.getByRole('button', { name: 'PT' }).click();
  await expect(page.getByTestId('teaching-warning')).toHaveText(/Versão didática\. Não use com dado real\./);
});

test('o funil tem as cinco etapas e todos os leads de exemplo', async ({ page }) => {
  await open(page, 'en', 'pipeline');
  const pipeline = page.getByTestId('pipeline');
  for (const stage of ['New', 'Contacted', 'Visit scheduled', 'Proposal', 'Closed']) {
    await expect(pipeline.getByRole('heading', { name: new RegExp(`^${stage}`) })).toBeVisible();
  }
  await expect(pipeline.locator('a.crm-funil-card')).toHaveCount(24);
});

test('cadastra um lead e abre o detalhe', async ({ page }) => {
  await open(page, 'pt', 'leads');
  await page.getByTestId('new-lead').click();
  const form = page.getByTestId('lead-form');
  await form.getByRole('button', { name: 'Salvar lead' }).click();
  await expect(form.getByText('Obrigatório')).toHaveCount(2);

  await form.getByLabel('Nome').fill('Sandra Teste');
  await form.getByLabel('Telefone').fill('555-0199');
  await form.getByLabel('Imóvel de interesse').selectOption('IM-108');
  await form.getByLabel('Corretora').selectOption('c');
  await form.getByRole('button', { name: 'Salvar lead' }).click();

  const detail = page.getByTestId('lead-detail');
  await expect(detail.getByRole('heading', { name: 'Sandra Teste' })).toBeVisible();
  await expect(detail.getByText('Corretora C', { exact: false }).first()).toBeVisible();

  await detail.getByLabel('O que aconteceu neste contato?').fill('Primeiro contato pelo telefone.');
  await detail.getByRole('button', { name: 'Adicionar anotação' }).click();
  await expect(detail.getByText('Primeiro contato pelo telefone.')).toBeVisible();

  await page.getByRole('link', { name: 'Leads', exact: true }).click();
  await expect(page.getByTestId('lead-table').getByRole('link', { name: 'Sandra Teste' })).toBeVisible();
});

test('busca e filtro da lista de leads', async ({ page }) => {
  await open(page, 'en', 'leads');
  const rows = page.getByTestId('lead-table').locator('tbody tr');
  await expect(rows).toHaveCount(24);
  await page.getByLabel('Search by name or phone').fill('0107');
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText('Camila Rocha');
  await page.getByLabel('Search by name or phone').fill('');
  await page.getByLabel('Stage').selectOption('proposal');
  await expect(rows).toHaveCount(3);
});

test('marcar um lembrete como feito move para Feitos', async ({ page }) => {
  await open(page, 'pt', 'reminders');
  const reminders = page.getByTestId('reminders');
  const hoje = reminders.locator('.fesb-card', { hasText: 'Hoje' });
  const feitos = reminders.locator('.fesb-card', { hasText: 'Feitos' });
  await expect(feitos.locator('li')).toHaveCount(2);
  await expect(hoje.locator('li')).toHaveCount(3);
  await hoje.locator('li').first().getByRole('checkbox').click();
  await expect(hoje.locator('li')).toHaveCount(2);
  await expect(feitos.locator('li')).toHaveCount(3);
});

test('imóveis mostram situação e preço na moeda do idioma', async ({ page }) => {
  await open(page, 'en', 'listings');
  const listings = page.getByTestId('listings');
  await expect(listings.locator('article')).toHaveCount(10);
  await expect(listings.locator('article').first()).toContainText('$320,000');
  await page.getByRole('button', { name: 'PT' }).click();
  await expect(listings.locator('article').first()).toContainText('R$');
});

test('lead sem retorno há 2 dias aparece em destaque e sai depois do contato', async ({ page }) => {
  await open(page, 'en', 'leads');
  const row = page.getByTestId('lead-table').locator('tr', { hasText: 'Gabriel Matos' });
  await expect(row.getByTestId('no-call-back')).toHaveText('No call back · 6 days');

  await row.getByRole('link', { name: 'Gabriel Matos' }).click();
  await page.getByRole('button', { name: 'Log a contact today' }).click();
  await page.getByRole('link', { name: 'Leads', exact: true }).click();
  await expect(row.getByTestId('no-call-back')).toHaveCount(0);
});
