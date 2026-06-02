import { test, expect } from '@playwright/test';

test('Ro\'yxatdan o\'tish va simulyatsiyani ishga tushirish', async ({ page }) => {
  await page.goto('/sandbox');

  // Forma elementlarini topish
  const nameInput = page.getByPlaceholder('Masalan: Alpha-7 test');
  const gravityInput = page.getByPlaceholder('0');
  const passwordInput = page.getByPlaceholder('Maxfiy parol');
  const submitButton = page.getByRole('button', { name: 'Tajribani Boshlash' });

  // Noto'g'ri ma'lumot kiritib ko'rish (Validatsiyani tekshirish)
  await nameInput.fill('ab'); // 3 ta harfdan kam
  await submitButton.click();
  await expect(page.getByText('Tajriba nomi kamida 3 ta harfdan iborat bo\'lishi kerak')).toBeVisible();

  // To'g'ri ma'lumotlarni kiritish
  await nameInput.fill('Graviton-V1');
  await gravityInput.fill('-50');
  await passwordInput.fill('Secret@123'); // 8+ harf va maxsus belgi

  // Forma yuborish
  page.on('dialog', dialog => {
    expect(dialog.message()).toContain('Tajriba \'Graviton-V1\' yaratildi!');
    dialog.accept();
  });
  
  await submitButton.click();
});
