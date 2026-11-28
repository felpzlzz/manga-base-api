
import { test, expect } from '@playwright/test';

test('cadastrar novo usuário no Manga Base', async ({ page }) => {

  // Identificador para não repetir e-mail e usuário
  const id = Date.now();

  // Abrir o Manga Base
  await page.goto('/');

  // Acessar a tela de autenticação
  await page.getByRole('link', {
    name: 'Entrar / Cadastrar'
  }).click();

  // Abrir formulário de cadastro
  await page.getByRole('button', {
    name: 'Criar novo cadastro'
  }).click();

  // Preencher os campos
  await page.getByRole('textbox', {
    name: 'Nome completo'
  }).fill('Usuario Teste');

  await page.getByRole('textbox', {
    name: 'Nome de usuário'
  }).fill(`teste${id}`);

  await page.getByRole('textbox', {
    name: 'E-mail'
  }).fill(`teste${id}@example.com`);

  await page.getByRole('textbox', {
    name: 'Senha (mínimo 6 caracteres)'
  }).fill('Teste123456');
  
  // Enviar cadastro
  await page.getByRole('button', {
    name: 'Cadastrar conta'
  }).click();

  // Verificar se foi direcionado ao dashboard
  await expect(page).toHaveURL(/dashboard/);

});
