import { expect, test } from '@playwright/test';

test('redirige al login cuando no hay sesión', async ({ page }) => {
  await page.goto('/tabs/anuncios');
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByRole('heading', { name: 'Iniciar sesión' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Entrar' })).toBeVisible();
});

test('valida el formulario de login vacío', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('button', { name: 'Entrar' }).click();
  await expect(page.getByText('Introduce el email y la contraseña.')).toBeVisible();
});
