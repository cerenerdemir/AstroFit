
import random

print("Sayı Tahmin Oyununa Hoş Geldin!")
rastgele_sayi = random.randint(1, 100)
tahmin_hakki = 5

while tahmin_hakki > 0:
    tahmin = int(input("1 ile 100 arasında bir sayı tahmin et: "))
    
    if tahmin == rastgele_sayi:
        print("Tebrikler! Doğru tahmin ettin 🎉")
        break
    elif tahmin < rastgele_sayi:
        print("Daha büyük bir sayı gir!")
    else:
        print("Daha küçük bir sayı gir!")
    
    tahmin_hakki -= 1
    print(f"Kalan hakkın: {tahmin_hakki}")

if tahmin_hakki == 0:
    print(f"Üzgünüm, tahmin hakkın bitti. Doğru sayı {rastgele_sayi} idi.")