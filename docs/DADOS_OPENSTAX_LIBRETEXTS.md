# Dados dos módulos F a J da Química que vêm da OpenStax e da LibreTexts

*(Gerado por `python3 tools/quimica/lista-openstax.py`; não editar à mão.)*

Os livros da OpenStax e as páginas da Chemistry LibreTexts usados aqui estão sob a licença **CC BY-NC-SA 4.0**. Os livros da OpenStax trazem ainda o aviso: "This book may not be used in the training of large language models or otherwise be ingested into large language models or generative AI offerings without OpenStax's prior written permission." O autor do site vai pedir essa permissão; enquanto ela não chega, este arquivo declara o uso feito.

**Uso feito:** valores de tabela (entalpias, energias de ligação, constantes de equilíbrio, potenciais padrão, pKa, Kps, constantes de formação), nomes e classificações, e exemplos refeitos com outros números. Cada valor fica em `tools/quimica/dados<módulo>.json` com o endereço da página e um trecho curto que o comprova; os temas do site não copiam o texto dos livros. Acesso gratuito aos livros em https://openstax.org.

**Totais:** LibreTexts 29 entradas, OpenStax 1405 entradas.

## Módulo F: Físico-química (`tools/quimica/dadosF.json`)

Entradas: LibreTexts 29, OpenStax 195.

### Páginas usadas

| Origem | Fonte (como está no arquivo de dados) | Entradas |
|---|---|---|
| LibreTexts | [Chemistry LibreTexts (libretexts_Bond_Energies)](<https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_(Physical_and_Theoretical_Chemistry)/Chemical_Bonding/Fundamentals_of_Chemical_Bonding/Bond_Energies>) | 25 |
| LibreTexts | [Chemistry LibreTexts (libretexts_4.04_Ea_Catalysts)](<https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_(Physical_and_Theoretical_Chemistry)/Kinetics/04%3A_Reaction_Mechanisms/4.04%3A_Ea_and_Catalysts>) | 3 |
| LibreTexts | [Chemistry LibreTexts (libretexts_Averill_15.02)](<https://chem.libretexts.org/Bookshelves/General_Chemistry/Book:_General_Chemistry:_Principles_Patterns_and_Applications_(Averill)/15:_Chemical_Equilibrium/15.02:_The_Equilibrium_Constant>) | 1 |
| OpenStax | [OpenStax Chemistry 2e: g-standard-thermodynamic-properties-for-selected-substances](<https://openstax.org/books/chemistry-2e/pages/g-standard-thermodynamic-properties-for-selected-substances>) | 93 |
| OpenStax | [OpenStax Chemistry 2e: e-water-properties](<https://openstax.org/books/chemistry-2e/pages/e-water-properties>) | 24 |
| OpenStax | [OpenStax Chemistry 2e: 7-5-strengths-of-ionic-and-covalent-bonds](<https://openstax.org/books/chemistry-2e/pages/7-5-strengths-of-ionic-and-covalent-bonds>) | 23 |
| OpenStax | [OpenStax Chemistry 2e: j-solubility-products](<https://openstax.org/books/chemistry-2e/pages/j-solubility-products>) | 14 |
| OpenStax | [OpenStax Chemistry 2e: h-ionization-constants-of-weak-acids](<https://openstax.org/books/chemistry-2e/pages/h-ionization-constants-of-weak-acids>) | 12 |
| OpenStax | [OpenStax Chemistry 2e: 5-3-enthalpy](<https://openstax.org/books/chemistry-2e/pages/5-3-enthalpy>) | 8 |
| OpenStax | [OpenStax Chemistry 2e: 14-2-ph-and-poh](<https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh>) | 7 |
| OpenStax | [OpenStax Chemistry 2e: 13-exercises](<https://openstax.org/books/chemistry-2e/pages/13-exercises>) | 3 |
| OpenStax | [OpenStax Chemistry 2e: 13-2-equilibrium-constants](<https://openstax.org/books/chemistry-2e/pages/13-2-equilibrium-constants>) | 2 |
| OpenStax | [OpenStax Chemistry 2e: 14-1-bronsted-lowry-acids-and-bases](<https://openstax.org/books/chemistry-2e/pages/14-1-bronsted-lowry-acids-and-bases>) | 2 |
| OpenStax | [OpenStax Chemistry 2e: 21-3-radioactive-decay](<https://openstax.org/books/chemistry-2e/pages/21-3-radioactive-decay>) | 2 |
| OpenStax | [OpenStax Chemistry 2e: 12-4-integrated-rate-laws](<https://openstax.org/books/chemistry-2e/pages/12-4-integrated-rate-laws>) | 1 |
| OpenStax | [OpenStax Chemistry 2e: 12-exercises](<https://openstax.org/books/chemistry-2e/pages/12-exercises>) | 1 |
| OpenStax | [OpenStax Chemistry 2e: 13-3-shifting-equilibria-le-chateliers-principle](<https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle>) | 1 |
| OpenStax | [OpenStax Chemistry 2e: 5-1-energy-basics](<https://openstax.org/books/chemistry-2e/pages/5-1-energy-basics>) | 1 |
| OpenStax | [OpenStax Chemistry 2e: i-ionization-constants-of-weak-bases](<https://openstax.org/books/chemistry-2e/pages/i-ionization-constants-of-weak-bases>) | 1 |

### Entradas

| Chave no arquivo | Valor | Origem |
|---|---|---|
| `formacao/H2O(l)/dHf/1` | –285.83 | OpenStax |
| `formacao/H2O(l)/dGf/1` | –237.1 | OpenStax |
| `formacao/H2O(l)/S/0` | 70.0 | OpenStax |
| `formacao/H2O(g)/dHf/1` | –241.82 | OpenStax |
| `formacao/H2O(g)/dGf/1` | –228.59 | OpenStax |
| `formacao/H2O(g)/S/0` | 188.8 | OpenStax |
| `formacao/CO2(g)/dHf/1` | –393.51 | OpenStax |
| `formacao/CO2(g)/dGf/1` | –394.36 | OpenStax |
| `formacao/CO2(g)/S/0` | 213.8 | OpenStax |
| `formacao/CO(g)/dHf/1` | –110.52 | OpenStax |
| `formacao/CO(g)/dGf/1` | –137.15 | OpenStax |
| `formacao/CO(g)/S/0` | 197.7 | OpenStax |
| `formacao/CH4(g)/dHf/1` | –74.6 | OpenStax |
| `formacao/CH4(g)/dGf/0` | –50.5 | OpenStax |
| `formacao/CH4(g)/S/0` | 186.3 | OpenStax |
| `formacao/C2H6(g)/dHf/1` | –84.0 | OpenStax |
| `formacao/C2H6(g)/dGf/0` | –32.0 | OpenStax |
| `formacao/C2H6(g)/S/0` | 229.2 | OpenStax |
| `formacao/C3H8(g)/dHf/1` | –103.8 | OpenStax |
| `formacao/C3H8(g)/dGf/0` | –23.4 | OpenStax |
| `formacao/C3H8(g)/S/0` | 270.3 | OpenStax |
| `formacao/C2H4(g)/dHf/1` | 52.4 | OpenStax |
| `formacao/C2H4(g)/dGf/0` | 68.4 | OpenStax |
| `formacao/C2H4(g)/S/0` | 219.3 | OpenStax |
| `formacao/C2H2(g)/dHf/1` | 227.4 | OpenStax |
| `formacao/C2H2(g)/dGf/0` | 209.2 | OpenStax |
| `formacao/C2H2(g)/S/0` | 200.9 | OpenStax |
| `formacao/C6H6(l)/dHf/1` | 49.1 | OpenStax |
| `formacao/C6H6(l)/dGf/0` | 124.50 | OpenStax |
| `formacao/C6H6(l)/S/0` | 173.4 | OpenStax |
| `formacao/CH3OH(l)/dHf/1` | –239.2 | OpenStax |
| `formacao/CH3OH(l)/dGf/0` | –166.6 | OpenStax |
| `formacao/CH3OH(l)/S/0` | 126.8 | OpenStax |
| `formacao/C2H5OH(l)/dHf/1` | –277.6 | OpenStax |
| `formacao/C2H5OH(l)/dGf/1` | –174.8 | OpenStax |
| `formacao/C2H5OH(l)/S/0` | 160.7 | OpenStax |
| `formacao/NH3(g)/dHf/1` | –45.9 | OpenStax |
| `formacao/NH3(g)/dGf/1` | –16.5 | OpenStax |
| `formacao/NH3(g)/S/0` | 192.8 | OpenStax |
| `formacao/NO(g)/dHf/1` | 90.25 | OpenStax |
| `formacao/NO(g)/dGf/1` | 87.6 | OpenStax |
| `formacao/NO(g)/S/0` | 210.8 | OpenStax |
| `formacao/NO2(g)/dHf/1` | 33.2 | OpenStax |
| `formacao/NO2(g)/dGf/1` | 51.30 | OpenStax |
| `formacao/NO2(g)/S/0` | 240.1 | OpenStax |
| `formacao/N2O4(g)/dHf/1` | 11.1 | OpenStax |
| `formacao/N2O4(g)/dGf/0` | 99.8 | OpenStax |
| `formacao/N2O4(g)/S/0` | 304.4 | OpenStax |
| `formacao/SO2(g)/dHf/1` | –296.83 | OpenStax |
| `formacao/SO2(g)/dGf/1` | –300.1 | OpenStax |
| `formacao/SO2(g)/S/0` | 248.2 | OpenStax |
| `formacao/SO3(g)/dHf/1` | –395.72 | OpenStax |
| `formacao/SO3(g)/dGf/1` | –371.06 | OpenStax |
| `formacao/SO3(g)/S/0` | 256.76 | OpenStax |
| `formacao/HCl(g)/dHf/1` | –92.307 | OpenStax |
| `formacao/HCl(g)/dGf/1` | –95.299 | OpenStax |
| `formacao/HCl(g)/S/0` | 186.9 | OpenStax |
| `formacao/NaCl(s)/dHf/1` | –411.2 | OpenStax |
| `formacao/NaCl(s)/dGf/1` | –384.1 | OpenStax |
| `formacao/NaCl(s)/S/0` | 72.1 | OpenStax |
| `formacao/CaCO3(s) calcita/dHf/1` | –1220.0 | OpenStax |
| `formacao/CaCO3(s) calcita/dGf/1` | –1081.4 | OpenStax |
| `formacao/CaCO3(s) calcita/S/0` | 110.0 | OpenStax |
| `formacao/CaO(s)/dHf/1` | –634.9 | OpenStax |
| `formacao/CaO(s)/dGf/1` | –603.3 | OpenStax |
| `formacao/CaO(s)/S/0` | 38.1 | OpenStax |
| `formacao/Fe2O3(s) hematita/dHf/1` | –824.2 | OpenStax |
| `formacao/Fe2O3(s) hematita/dGf/0` | –742.2 | OpenStax |
| `formacao/Fe2O3(s) hematita/S/0` | 87.40 | OpenStax |
| `formacao/Al2O3(s)/dHf/1` | –1676 | OpenStax |
| `formacao/Al2O3(s)/dGf/1` | –1582 | OpenStax |
| `formacao/Al2O3(s)/S/0` | 50.92 | OpenStax |
| `formacao/H2O2(l)/dHf/1` | –187.78 | OpenStax |
| `formacao/H2O2(l)/dGf/1` | –120.35 | OpenStax |
| `formacao/H2O2(l)/S/0` | 109.6 | OpenStax |
| `formacao/O3(g)/dHf/1` | 142.7 | OpenStax |
| `formacao/O3(g)/dGf/1` | 163.2 | OpenStax |
| `formacao/O3(g)/S/0` | 238.9 | OpenStax |
| `formacao/H2(g)/dHf/0` | 0 | OpenStax |
| `formacao/H2(g)/dGf/1` | 0 | OpenStax |
| `formacao/H2(g)/S/0` | 130.7 | OpenStax |
| `formacao/O2(g)/dHf/0` | 0 | OpenStax |
| `formacao/O2(g)/dGf/1` | 0 | OpenStax |
| `formacao/O2(g)/S/0` | 205.2 | OpenStax |
| `formacao/N2(g)/dHf/0` | 0 | OpenStax |
| `formacao/N2(g)/dGf/0` | 0 | OpenStax |
| `formacao/N2(g)/S/0` | 191.6 | OpenStax |
| `formacao/C(grafite)/dHf/1` | 0 | OpenStax |
| `formacao/C(grafite)/dGf/1` | 0 | OpenStax |
| `formacao/C(grafite)/S/0` | 5.740 | OpenStax |
| `formacao/C(diamante)/dHf/1` | 1.89 | OpenStax |
| `formacao/C(diamante)/dGf/1` | 2.90 | OpenStax |
| `formacao/C(diamante)/S/0` | 2.38 | OpenStax |
| `ligacao/H–H/0` | 436 | OpenStax |
| `ligacao/H–H/1` | 432 | LibreTexts |
| `ligacao/C–H/0` | 415 | OpenStax |
| `ligacao/C–H/1` | 413 | LibreTexts |
| `ligacao/C–C/0` | 345 | OpenStax |
| `ligacao/C–C/1` | 347 | LibreTexts |
| `ligacao/C=C/0` | 611 | OpenStax |
| `ligacao/C=C/1` | 614 | LibreTexts |
| `ligacao/C≡C/0` | 837 | OpenStax |
| `ligacao/C≡C/1` | 839 | LibreTexts |
| `ligacao/C–O/0` | 350 | OpenStax |
| `ligacao/C–O/1` | 358 | LibreTexts |
| `ligacao/C=O/0` | 741 | OpenStax |
| `ligacao/C=O/1` | 745 | LibreTexts |
| `ligacao/C=O/2` | 799 | LibreTexts |
| `ligacao/O–H/0` | 464 | OpenStax |
| `ligacao/O–H/1` | 467 | LibreTexts |
| `ligacao/O=O/0` | 498 | OpenStax |
| `ligacao/O=O/1` | 495 | LibreTexts |
| `ligacao/N≡N/0` | 946 | OpenStax |
| `ligacao/N≡N/1` | 941 | LibreTexts |
| `ligacao/N–H/0` | 390 | OpenStax |
| `ligacao/N–H/1` | 391 | LibreTexts |
| `ligacao/N=O/0` | 607 | LibreTexts |
| `ligacao/Cl–Cl/0` | 243 | OpenStax |
| `ligacao/Cl–Cl/1` | 239 | LibreTexts |
| `ligacao/H–Cl/0` | 432 | OpenStax |
| `ligacao/H–Cl/1` | 427 | LibreTexts |
| `ligacao/C–Cl/0` | 330 | OpenStax |
| `ligacao/C–Cl/1` | 339 | LibreTexts |
| `ligacao/F–F/0` | 160 | OpenStax |
| `ligacao/F–F/1` | 154 | LibreTexts |
| `ligacao/H–F/0` | 569 | OpenStax |
| `ligacao/H–F/1` | 565 | LibreTexts |
| `ligacao/Br–Br/0` | 190 | OpenStax |
| `ligacao/Br–Br/1` | 193 | LibreTexts |
| `ligacao/H–Br/0` | 370 | OpenStax |
| `ligacao/H–Br/1` | 363 | LibreTexts |
| `ligacao/I–I/0` | 150 | OpenStax |
| `ligacao/I–I/1` | 149 | LibreTexts |
| `ligacao/H–I/0` | 295 | OpenStax |
| `ligacao/H–I/1` | 295 | LibreTexts |
| `ligacao/C–N/0` | 290 | OpenStax |
| `ligacao/C–N/1` | 305 | LibreTexts |
| `ligacao/C≡N/0` | 891 | OpenStax |
| `ligacao/C≡N/1` | 891 | LibreTexts |
| `ligacao/C≡O (monóxido de carbono, extra)/0` | 1080 | OpenStax |
| `ligacao/C≡O (monóxido de carbono, extra)/1` | 1072 | LibreTexts |
| `agua/calor_especifico_liquida/2` | 4.184 | OpenStax |
| `agua/calor_especifico_liquida/3` | 4.184 | OpenStax |
| `agua/calor_especifico_gelo/0` | 2.093 | OpenStax |
| `agua/calor_especifico_vapor/0` | 1.864 | OpenStax |
| `agua/entalpia_fusao/4` | 6.088 | OpenStax |
| `agua/entalpia_vaporizacao/3` | 40.656 | OpenStax |
| `agua/entalpia_vaporizacao/4` | 44.016 | OpenStax |
| `agua/Kw/0 °C/0` | 0.112 | OpenStax |
| `agua/Kw/0 °C/1` | 14.95 | OpenStax |
| `agua/Kw/10 °C/0` | 0.288 | OpenStax |
| `agua/Kw/10 °C/1` | 14.54 | OpenStax |
| `agua/Kw/20 °C/0` | 0.671 | OpenStax |
| `agua/Kw/20 °C/1` | 14.17 | OpenStax |
| `agua/Kw/25 °C/0` | 0.991 | OpenStax |
| `agua/Kw/25 °C/1` | 14.00 | OpenStax |
| `agua/Kw/30 °C/0` | 1.432 | OpenStax |
| `agua/Kw/30 °C/1` | 13.84 | OpenStax |
| `agua/Kw/40 °C/0` | 2.851 | OpenStax |
| `agua/Kw/40 °C/1` | 13.55 | OpenStax |
| `agua/Kw/50 °C/0` | 5.297 | OpenStax |
| `agua/Kw/50 °C/1` | 13.28 | OpenStax |
| `agua/Kw/60 °C/0` | 9.311 | OpenStax |
| `agua/Kw/60 °C/1` | 13.03 | OpenStax |
| `agua/Kw/100 °C/0` | 56.23 | OpenStax |
| `agua/Kw/100 °C/1` | 12.25 | OpenStax |
| `agua/Kw/texto/1` | 5.6 ×× 10−13 | OpenStax |
| `agua/Kw/texto/2` | 2.4 ×× 10−13 | OpenStax |
| `combustao/H2/5` | −285.8 | OpenStax |
| `combustao/C(grafite)/2` | −393.5 | OpenStax |
| `combustao/CH4/5` | −890.8 | OpenStax |
| `combustao/C8H18 (isooctano, 2,2,4-trimetilpentano)/0` | –5465.5 | OpenStax |
| `combustao/etanol/4` | −1366.8 | OpenStax |
| `combustao/metanol/4` | −726.1 | OpenStax |
| `combustao/extras/C2H2/2` | −1301.1 | OpenStax |
| `combustao/extras/CO/0` | −283.0 | OpenStax |
| `acidos/acetico/1` | 1.8 ×× 10−5 | OpenStax |
| `acidos/formico/1` | 1.8 ×× 10−4 | OpenStax |
| `acidos/fluoridrico/2` | 6.4 ×× 10−4 | OpenStax |
| `acidos/cianidrico/1` | 4.9 ×× 10−10 | OpenStax |
| `acidos/hipocloroso/1` | 2.9 ×× 10−8 | OpenStax |
| `acidos/nitroso/1` | 4.6 ×× 10−4 | OpenStax |
| `acidos/carbonico/pKa1/2` | 4.3 ×× 10−7 | OpenStax |
| `acidos/carbonico/pKa2/1` | 4.7 ×× 10−11 | OpenStax |
| `acidos/fosforico/pKa1/1` | 7.5 ×× 10−3 | OpenStax |
| `acidos/fosforico/pKa2/1` | 6.2 ×× 10−8 | OpenStax |
| `acidos/fosforico/pKa3/1` | 4.2 ×× 10−13 | OpenStax |
| `acidos/sulfidrico_pKa1/2` | 8.9 ×× 10−8 | OpenStax |
| `acidos/amonio/3` | 1.8 ×× 10−5 | OpenStax |
| `kps/AgCl/1` | 1.6 ×× 10−10 | OpenStax |
| `kps/AgBr/1` | 5.0 ×× 10−13 | OpenStax |
| `kps/AgI/1` | 1.5 ×× 10−16 | OpenStax |
| `kps/Ag2CrO4/1` | 9.0 ×× 10−12 | OpenStax |
| `kps/BaSO4/1` | 2.3 ×× 10−8 | OpenStax |
| `kps/CaCO3/2` | 8.7 ×× 10−9 | OpenStax |
| `kps/CaF2/1` | 4.0 ×× 10−11 | OpenStax |
| `kps/Ca(OH)2/1` | 1.3 ×× 10−6 | OpenStax |
| `kps/Mg(OH)2/1` | 8.9 ×× 10−12 | OpenStax |
| `kps/PbCl2/1` | 1.6 ×× 10−5 | OpenStax |
| `kps/PbI2/1` | 1.4 ×× 10−8 | OpenStax |
| `kps/Fe(OH)3/1` | 4 ×× 10−38 | OpenStax |
| `kps/CaSO4/2` | 6.1 ×× 10−5 | OpenStax |
| `kps/Al(OH)3/1` | 2 ×× 10−32 | OpenStax |
| `equilibrios/N2O4 ⇌ 2 NO2/0` | 6.53 ± 0.03 × 10−3 | LibreTexts |
| `equilibrios/N2O4 ⇌ 2 NO2/1` | 1.6×102 | OpenStax |
| `equilibrios/N2O4 ⇌ 2 NO2/3` | 1.07×10−5 | OpenStax |
| `equilibrios/N2 + 3 H2 ⇌ 2 NH3/8` | 0.50 | OpenStax |
| `equilibrios/H2 + I2 ⇌ 2 HI/0` | 50.0 | OpenStax |
| `equilibrios/H2 + I2 ⇌ 2 HI/1` | 50.2 | OpenStax |
| `equilibrios/H2 + I2 ⇌ 2 HI/2` | 53 | OpenStax |
| `cinetica/Ea_H2O2/sem_catalisador/0` | 75.3 | LibreTexts |
| `cinetica/Ea_H2O2/iodeto/0` | 56.5 | LibreTexts |
| `cinetica/Ea_H2O2/catalase/0` | 8.4 | LibreTexts |
| `cinetica/meia_vida/C-14/1` | 5730 | OpenStax |
| `cinetica/meia_vida/I-131/1` | 0.138 | OpenStax |
| `cinetica/meia_vida/U-238/1` | 4.5 ×× 109 | OpenStax |
| `cinetica/N2O5/0` | 6.2 ×× 10−4 | OpenStax |
| `ph_comum/suco_de_lima (substituto, não é limão-siciliano)/0` | about 2 | OpenStax |
| `ph_comum/cafe/1` | just past 5 | OpenStax |
| `ph_comum/sangue/2` | just beyond 7 | OpenStax |
| `ph_comum/leite_de_magnesia/0` | just past a p H of 10.5 | OpenStax |
| `ph_comum/amoniaco_domestico/1` | just before a pH of 12 | OpenStax |
| `ph_comum/suco_gastrico/3` | about 1.5 | OpenStax |
| `ph_comum/extras/vinho/0` | around 3.5 | OpenStax |

## Módulo G: Eletroquímica (`tools/quimica/dadosG.json`)

Entradas: OpenStax 93.

### Páginas usadas

| Origem | Fonte (como está no arquivo de dados) | Entradas |
|---|---|---|
| OpenStax | [OpenStax Chemistry 2e: l-standard-electrode-half-cell-potentials](<https://openstax.org/books/chemistry-2e/pages/l-standard-electrode-half-cell-potentials>) | 40 |
| OpenStax | [OpenStax Chemistry 2e: 17-5-batteries-and-fuel-cells](<https://openstax.org/books/chemistry-2e/pages/17-5-batteries-and-fuel-cells>) | 23 |
| OpenStax | [OpenStax Chemistry 2e: 17-6-corrosion](<https://openstax.org/books/chemistry-2e/pages/17-6-corrosion>) | 14 |
| OpenStax | [OpenStax Chemistry 2e: 17-7-electrolysis](<https://openstax.org/books/chemistry-2e/pages/17-7-electrolysis>) | 12 |
| OpenStax | [OpenStax Chemistry 2e: 17-4-potential-free-energy-and-equilibrium](<https://openstax.org/books/chemistry-2e/pages/17-4-potential-free-energy-and-equilibrium>) | 2 |
| OpenStax | [OpenStax Chemistry 2e: 17-key-equations](<https://openstax.org/books/chemistry-2e/pages/17-key-equations>) | 2 |

### Entradas

| Chave no arquivo | Valor | Origem |
|---|---|---|
| `potenciais/Li+ + e- -> Li/1` | −3.04 | OpenStax |
| `potenciais/K+ + e- -> K/1` | −2.931 | OpenStax |
| `potenciais/Ca2+ + 2e- -> Ca/1` | −2.868 | OpenStax |
| `potenciais/Na+ + e- -> Na/1` | −2.71 | OpenStax |
| `potenciais/Mg2+ + 2e- -> Mg/1` | −2.372 | OpenStax |
| `potenciais/Al3+ + 3e- -> Al/1` | −1.662 | OpenStax |
| `potenciais/Mn2+ + 2e- -> Mn/1` | −1.185 | OpenStax |
| `potenciais/Zn2+ + 2e- -> Zn/1` | −0.7618 | OpenStax |
| `potenciais/Cr3+ + 3e- -> Cr/1` | −0.744 | OpenStax |
| `potenciais/Fe2+ + 2e- -> Fe/1` | −0.447 | OpenStax |
| `potenciais/Fe2+ + 2e- -> Fe/2` | −0.44 | OpenStax |
| `potenciais/Cd2+ + 2e- -> Cd/1` | −0.4030 | OpenStax |
| `potenciais/Co2+ + 2e- -> Co/1` | −0.28 | OpenStax |
| `potenciais/Ni2+ + 2e- -> Ni/1` | −0.257 | OpenStax |
| `potenciais/Sn2+ + 2e- -> Sn/1` | −0.1375 | OpenStax |
| `potenciais/Pb2+ + 2e- -> Pb/1` | −0.1262 | OpenStax |
| `potenciais/2H+ + 2e- -> H2/1` | 0.00 | OpenStax |
| `potenciais/Sn4+ + 2e- -> Sn2+/1` | +0.151 | OpenStax |
| `potenciais/Cu2+ + e- -> Cu+/1` | +0.153 | OpenStax |
| `potenciais/Cu2+ + 2e- -> Cu/1` | +0.337 | OpenStax |
| `potenciais/Cu+ + e- -> Cu/1` | +0.521 | OpenStax |
| `potenciais/I2 + 2e- -> 2I-/1` | +0.5355 | OpenStax |
| `potenciais/Fe3+ + e- -> Fe2+/1` | +0.771 | OpenStax |
| `potenciais/Hg2 2+ + 2e- -> 2Hg/1` | +0.7973 | OpenStax |
| `potenciais/Ag+ + e- -> Ag/1` | +0.7996 | OpenStax |
| `potenciais/Hg2+ + 2e- -> Hg/1` | +0.851 | OpenStax |
| `potenciais/Br2 + 2e- -> 2Br-/2` | +1.0873 | OpenStax |
| `potenciais/Pt2+ + 2e- -> Pt/1` | +1.20 | OpenStax |
| `potenciais/O2 + 4H+ + 4e- -> 2H2O/1` | +1.229 | OpenStax |
| `potenciais/Cl2 + 2e- -> 2Cl-/1` | +1.35827 | OpenStax |
| `potenciais/Cr2O7 2- + 14H+ + 6e- -> 2Cr3+ + 7H2O/1` | +1.232 | OpenStax |
| `potenciais/Au3+ + 3e- -> Au/1` | +1.498 | OpenStax |
| `potenciais/MnO4- + 8H+ + 5e- -> Mn2+ + 4H2O/1` | +1.507 | OpenStax |
| `potenciais/H2O2 + 2H+ + 2e- -> 2H2O/1` | +1.776 | OpenStax |
| `potenciais/F2 + 2e- -> 2F-/1` | +2.866 | OpenStax |
| `potenciais/2H2O + 2e- -> H2 + 2OH-/1` | −0.8277 | OpenStax |
| `potenciais/O2 + 2H2O + 4e- -> 4OH-/1` | +0.401 | OpenStax |
| `potenciais/PbO2 + SO4 2- + 4H+ + 2e- -> PbSO4 + 2H2O/0` | +1.69 | OpenStax |
| `potenciais/PbSO4 + 2e- -> Pb + SO4 2-/2` | −0.3505 | OpenStax |
| `potenciais/AgCl + e- -> Ag + Cl-/1` | +0.22233 | OpenStax |
| `potenciais/MnO2 + 4H+ + 2e- -> Mn2+ + 2H2O/1` | +1.23 | OpenStax |
| `constantes/Faraday/1` | 96,485 | OpenStax |
| `constantes/RT_sobre_F_25C/1` | 0.0257 | OpenStax |
| `constantes/fator_nernst_log10_25C/1` | 0.0592 | OpenStax |
| `constantes/fator_nernst_log10_25C/2` | 0.0592 | OpenStax |
| `pilhas/daniell/global/1` | Zn(s)+Cu2+(aq)⟶Zn2+(aq)+Cu(s) | OpenStax |
| `pilhas/alcalina/tensao/2` | +1.43 | OpenStax |
| `pilhas/alcalina/anodo/1` | Zn(s)+2OH−(aq)⟶ZnO(s)+H2O(l)+2e− | OpenStax |
| `pilhas/alcalina/catodo/1` | 2MnO2(s)+H2O(l)+2e−⟶Mn2O3(s)+2OH−(aq) | OpenStax |
| `pilhas/alcalina/global/1` | Zn(s)+2MnO2(s)⟶ZnO(s)+Mn2O3(s) | OpenStax |
| `pilhas/pilha_seca_zinco_carbono/tensao/0` | 1.5 | OpenStax |
| `pilhas/pilha_seca_zinco_carbono/anodo/0` | Zn(s)⟶Zn2+(aq)+2e− | OpenStax |
| `pilhas/pilha_seca_zinco_carbono/catodo/0` | 2MnO2(s)+2NH4Cl(aq)+2e−⟶Mn2O3(s)+2NH3(aq)+H2O(l)+2Cl− | OpenStax |
| `pilhas/chumbo_acido/tensao_por_celula/3` | 2 | OpenStax |
| `pilhas/chumbo_acido/tensao_6_celulas/0` | 12 | OpenStax |
| `pilhas/chumbo_acido/numero_de_celulas/0` | six | OpenStax |
| `pilhas/chumbo_acido/anodo/1` | Pb ( s ) + HSO 4 − ( a q ) ⟶ PbSO 4 ( s ) + H + ( a q ) + 2e − | OpenStax |
| `pilhas/chumbo_acido/catodo/1` | PbO 2 ( s ) + HSO 4 − ( a q ) + 3H + ( a q ) + 2e − ⟶ PbSO 4 ( s ) + … | OpenStax |
| `pilhas/chumbo_acido/global/1` | Pb ( s ) + PbO 2 ( s ) + 2 H 2 SO 4 ( a q ) ⟶ 2PbSO 4 ( s ) + 2 H 2 O… | OpenStax |
| `pilhas/ion_litio/tensao_nominal/3` | 3.7 | OpenStax |
| `pilhas/ion_litio/anodo/1` | xLiC6⇌xLi++xe−+xC6 | OpenStax |
| `pilhas/ion_litio/catodo/1` | Li1−xCoO2+xLi++xe−⇌LiCoO2 | OpenStax |
| `pilhas/ion_litio/global/1` | Li1−xCoO2+xLiC6⇌LiCoO2+xC6 | OpenStax |
| `pilhas/celula_combustivel_H2/tensao/1` | 1.2 | OpenStax |
| `pilhas/celula_combustivel_H2/tensao/2` | 1.2 | OpenStax |
| `pilhas/celula_combustivel_H2/anodo/0` | 2H2(g)⟶4H+(aq)+4e− | OpenStax |
| `pilhas/celula_combustivel_H2/catodo/0` | O2(g)+4H+(aq)+4e−⟶2H2O(g) | OpenStax |
| `pilhas/celula_combustivel_H2/global/0` | 2H2(g)+O2(g)⟶2H2O(g) | OpenStax |
| `eletrolise/agua/tensao_minima/0` | +1.229 | OpenStax |
| `eletrolise/agua/E_celula_padrao/1` | −1.229 | OpenStax |
| `eletrolise/agua/proporcao_H2_O2/2` | 2H2O(l)⟶2H2(g)+O2(g) | OpenStax |
| `eletrolise/agua/anodo/0` | 2H2O(l)⟶O2(g)+4H+(aq)+4e− | OpenStax |
| `eletrolise/agua/catodo/0` | 2H+(aq)+2e−⟶H2(g) | OpenStax |
| `eletrolise/cloro_alcali/competicao_agua_cloreto/0` | water may be oxidized at a less negative/more positive potential (–1.… | OpenStax |
| `eletrolise/NaCl_fundido_Downs/frase/0` | their industrial production relies on the large-scale electrolysis of… | OpenStax |
| `eletrolise/NaCl_fundido_Downs/reacoes/0` | anode:2Cl−(l)⟶Cl2(g)+2e−cathode:Na+(l)+e−⟶Na(l) | OpenStax |
| `eletrolise/NaCl_fundido_Downs/eletrodos/0` | they typically use iron cathodes and carbon anodes | OpenStax |
| `eletrolise/galvanoplastia/definicao/2` | Electroplating results in a thin coating of one metal on top of a con… | OpenStax |
| `eletrolise/galvanoplastia/metais_comuns/0` | cadmium, chromium, copper, gold, nickel, silver, and tin | OpenStax |
| `eletrolise/faraday_exemplo/frase/0` | a current of 10.23 A was passed through an electrolytic cell for exac… | OpenStax |
| `corrosao/ferrugem_formula/1` | Fe2O3·xH2O | OpenStax |
| `corrosao/ferrugem_formula/2` | results in the production of an iron(III) oxide hydrate known as rust | OpenStax |
| `corrosao/ferrugem_agua_e_oxigenio/3` | Iron will rust when it is exposed to oxygen and water | OpenStax |
| `corrosao/ferrugem_nao_protege/0` | the formation of rust does not create a protective layer and so corro… | OpenStax |
| `corrosao/ferrugem_pilha/reacoes/0` | anode:Fe(s)⟶Fe2+(aq)+2e−EFe2+/Fe°=−0.44 V cathode:O2(g)+4H+(aq)+4e−⟶2… | OpenStax |
| `corrosao/ferrugem_pilha/E_celula/0` | +1.67 | OpenStax |
| `corrosao/pintura/0` | The layer of paint prevents the water and oxygen necessary for rust f… | OpenStax |
| `corrosao/galvanizacao/1` | galvanization, a process in which the metal to be protected is coated… | OpenStax |
| `corrosao/anodo_de_sacrificio/1` | zinc or magnesium | OpenStax |
| `corrosao/anodo_de_sacrificio/2` | The more active metals (lower reduction potential) are called sacrifi… | OpenStax |
| `corrosao/protecao_catodica/1` | Another important way to protect metal is to make it the cathode in a… | OpenStax |
| `corrosao/aco_inoxidavel_frase/1` | stainless steel is an alloy of iron containing a small amount of chro… | OpenStax |
| `corrosao/patina_cobre/0` | formation of patina creates a protective layer on the copper surface,… | OpenStax |

## Módulo H: Química orgânica (`tools/quimica/dadosH.json`)

Entradas: OpenStax 243.

### Páginas usadas

| Origem | Fonte (como está no arquivo de dados) | Entradas |
|---|---|---|
| OpenStax | [OpenStax Organic Chemistry: c-glossary](<https://openstax.org/books/organic-chemistry/pages/c-glossary>) | 29 |
| OpenStax | [OpenStax Chemistry 2e: 20-1-hydrocarbons](<https://openstax.org/books/chemistry-2e/pages/20-1-hydrocarbons>) | 28 |
| OpenStax | [OpenStax Organic Chemistry: b-acidity-constants-for-some-organic-compounds](<https://openstax.org/books/organic-chemistry/pages/b-acidity-constants-for-some-organic-compounds>) | 26 |
| OpenStax | [OpenStax Organic Chemistry: 16-4-substituent-effects-in-electrophilic-substitutions](<https://openstax.org/books/organic-chemistry/pages/16-4-substituent-effects-in-electrophilic-substitutions>) | 16 |
| OpenStax | [OpenStax Organic Chemistry: 3-chemistry-matters-gasoline](<https://openstax.org/books/organic-chemistry/pages/3-chemistry-matters-gasoline>) | 13 |
| OpenStax | [OpenStax Organic Chemistry: 11-summary](<https://openstax.org/books/organic-chemistry/pages/11-summary>) | 10 |
| OpenStax | [OpenStax Organic Chemistry: 20-2-structure-and-properties-of-carboxylic-acids](<https://openstax.org/books/organic-chemistry/pages/20-2-structure-and-properties-of-carboxylic-acids>) | 10 |
| OpenStax | [OpenStax Chemistry 2e: 7-5-strengths-of-ionic-and-covalent-bonds](<https://openstax.org/books/chemistry-2e/pages/7-5-strengths-of-ionic-and-covalent-bonds>) | 8 |
| OpenStax | [OpenStax Organic Chemistry: 3-2-alkanes-and-alkane-isomers](<https://openstax.org/books/organic-chemistry/pages/3-2-alkanes-and-alkane-isomers>) | 8 |
| OpenStax | [OpenStax Organic Chemistry: 1-8-sp2-hybrid-orbitals-and-the-structure-of-ethylene](<https://openstax.org/books/organic-chemistry/pages/1-8-sp2-hybrid-orbitals-and-the-structure-of-ethylene>) | 7 |
| OpenStax | [OpenStax Organic Chemistry: 1-9-sp-hybrid-orbitals-and-the-structure-of-acetylene](<https://openstax.org/books/organic-chemistry/pages/1-9-sp-hybrid-orbitals-and-the-structure-of-acetylene>) | 6 |
| OpenStax | [OpenStax Organic Chemistry: 26-1-structures-of-amino-acids](<https://openstax.org/books/organic-chemistry/pages/26-1-structures-of-amino-acids>) | 6 |
| OpenStax | [OpenStax Chemistry 2e: i-ionization-constants-of-weak-bases](<https://openstax.org/books/chemistry-2e/pages/i-ionization-constants-of-weak-bases>) | 5 |
| OpenStax | [OpenStax Chemistry 2e: 20-3-aldehydes-ketones-carboxylic-acids-and-esters](<https://openstax.org/books/chemistry-2e/pages/20-3-aldehydes-ketones-carboxylic-acids-and-esters>) | 4 |
| OpenStax | [OpenStax Chemistry 2e: h-ionization-constants-of-weak-acids](<https://openstax.org/books/chemistry-2e/pages/h-ionization-constants-of-weak-acids>) | 4 |
| OpenStax | [OpenStax Organic Chemistry: 15-3-aromaticity-and-the-huckel-4n-2-rule](<https://openstax.org/books/organic-chemistry/pages/15-3-aromaticity-and-the-huckel-4n-2-rule>) | 4 |
| OpenStax | [OpenStax Organic Chemistry: 17-2-properties-of-alcohols-and-phenols](<https://openstax.org/books/organic-chemistry/pages/17-2-properties-of-alcohols-and-phenols>) | 4 |
| OpenStax | [OpenStax Organic Chemistry: 24-3-basicity-of-amines](<https://openstax.org/books/organic-chemistry/pages/24-3-basicity-of-amines>) | 4 |
| OpenStax | [OpenStax Chemistry 2e: 8-2-hybrid-atomic-orbitals](<https://openstax.org/books/chemistry-2e/pages/8-2-hybrid-atomic-orbitals>) | 3 |
| OpenStax | [OpenStax Organic Chemistry: 1-6-sp3-hybrid-orbitals-and-the-structure-of-methane](<https://openstax.org/books/organic-chemistry/pages/1-6-sp3-hybrid-orbitals-and-the-structure-of-methane>) | 3 |
| OpenStax | [OpenStax Organic Chemistry: 11-12-a-summary-of-reactivity-sn1-sn2-e1-e1cb-and-e2](<https://openstax.org/books/organic-chemistry/pages/11-12-a-summary-of-reactivity-sn1-sn2-e1-e1cb-and-e2>) | 3 |
| OpenStax | [OpenStax Organic Chemistry: 15-2-structure-and-stability-of-benzene](<https://openstax.org/books/organic-chemistry/pages/15-2-structure-and-stability-of-benzene>) | 3 |
| OpenStax | [OpenStax Organic Chemistry: 16-3-alkylation-and-acylation-of-aromatic-rings-the-friedel-c…](<https://openstax.org/books/organic-chemistry/pages/16-3-alkylation-and-acylation-of-aromatic-rings-the-friedel-crafts-reaction>) | 3 |
| OpenStax | [OpenStax Organic Chemistry: 17-7-oxidation-of-alcohols](<https://openstax.org/books/organic-chemistry/pages/17-7-oxidation-of-alcohols>) | 3 |
| OpenStax | [OpenStax Organic Chemistry: 1-7-sp3-hybrid-orbitals-and-the-structure-of-ethane](<https://openstax.org/books/organic-chemistry/pages/1-7-sp3-hybrid-orbitals-and-the-structure-of-ethane>) | 2 |
| OpenStax | [OpenStax Organic Chemistry: 10-2-preparing-alkyl-halides-from-alkanes-radical-halogenation](<https://openstax.org/books/organic-chemistry/pages/10-2-preparing-alkyl-halides-from-alkanes-radical-halogenation>) | 2 |
| OpenStax | [OpenStax Organic Chemistry: 11-3-characteristics-of-the-sn2-reaction](<https://openstax.org/books/organic-chemistry/pages/11-3-characteristics-of-the-sn2-reaction>) | 2 |
| OpenStax | [OpenStax Organic Chemistry: 11-5-characteristics-of-the-sn1-reaction](<https://openstax.org/books/organic-chemistry/pages/11-5-characteristics-of-the-sn1-reaction>) | 2 |
| OpenStax | [OpenStax Organic Chemistry: 16-2-other-aromatic-substitutions](<https://openstax.org/books/organic-chemistry/pages/16-2-other-aromatic-substitutions>) | 2 |
| OpenStax | [OpenStax Organic Chemistry: 18-2-preparing-ethers](<https://openstax.org/books/organic-chemistry/pages/18-2-preparing-ethers>) | 2 |
| OpenStax | [OpenStax Organic Chemistry: 2-8-acid-and-base-strength](<https://openstax.org/books/organic-chemistry/pages/2-8-acid-and-base-strength>) | 2 |
| OpenStax | [OpenStax Organic Chemistry: 21-3-reactions-of-carboxylic-acids](<https://openstax.org/books/organic-chemistry/pages/21-3-reactions-of-carboxylic-acids>) | 2 |
| OpenStax | [OpenStax Organic Chemistry: 25-6-reactions-of-monosaccharides](<https://openstax.org/books/organic-chemistry/pages/25-6-reactions-of-monosaccharides>) | 2 |
| OpenStax | [OpenStax Organic Chemistry: 7-8-orientation-of-electrophilic-additions-markovnikovs-rule](<https://openstax.org/books/organic-chemistry/pages/7-8-orientation-of-electrophilic-additions-markovnikovs-rule>) | 2 |
| OpenStax | [OpenStax Organic Chemistry: 8-6-reduction-of-alkenes-hydrogenation](<https://openstax.org/books/organic-chemistry/pages/8-6-reduction-of-alkenes-hydrogenation>) | 2 |
| OpenStax | [OpenStax Chemistry 2e: 20-2-alcohols-and-ethers](<https://openstax.org/books/chemistry-2e/pages/20-2-alcohols-and-ethers>) | 1 |
| OpenStax | [OpenStax Organic Chemistry: 11-2-the-sn2-reaction](<https://openstax.org/books/organic-chemistry/pages/11-2-the-sn2-reaction>) | 1 |
| OpenStax | [OpenStax Organic Chemistry: 11-4-the-sn1-reaction](<https://openstax.org/books/organic-chemistry/pages/11-4-the-sn1-reaction>) | 1 |
| OpenStax | [OpenStax Organic Chemistry: 11-7-elimination-reactions-zaitsevs-rule](<https://openstax.org/books/organic-chemistry/pages/11-7-elimination-reactions-zaitsevs-rule>) | 1 |
| OpenStax | [OpenStax Organic Chemistry: 19-3-oxidation-of-aldehydes-and-ketones](<https://openstax.org/books/organic-chemistry/pages/19-3-oxidation-of-aldehydes-and-ketones>) | 1 |
| OpenStax | [OpenStax Organic Chemistry: 21-6-chemistry-of-esters](<https://openstax.org/books/organic-chemistry/pages/21-6-chemistry-of-esters>) | 1 |
| OpenStax | [OpenStax Organic Chemistry: 27-2-soap](<https://openstax.org/books/organic-chemistry/pages/27-2-soap>) | 1 |
| OpenStax | [OpenStax Organic Chemistry: 5-6-diastereomers](<https://openstax.org/books/organic-chemistry/pages/5-6-diastereomers>) | 1 |
| OpenStax | [OpenStax Organic Chemistry: 7-9-carbocation-structure-and-stability](<https://openstax.org/books/organic-chemistry/pages/7-9-carbocation-structure-and-stability>) | 1 |
| OpenStax | [OpenStax Organic Chemistry: 8-2-halogenation-of-alkenes-addition-of-x2](<https://openstax.org/books/organic-chemistry/pages/8-2-halogenation-of-alkenes-addition-of-x2>) | 1 |
| OpenStax | [OpenStax Organic Chemistry: 8-8-oxidation-of-alkenes-cleavage-to-carbonyl-compounds](<https://openstax.org/books/organic-chemistry/pages/8-8-oxidation-of-alkenes-cleavage-to-carbonyl-compounds>) | 1 |

### Entradas

| Chave no arquivo | Valor | Origem |
|---|---|---|
| `compostos/methane/fusao/2` | –182.5 | OpenStax |
| `compostos/methane/ebulicao/2` | –161.5 | OpenStax |
| `compostos/methane/pKa/0` | ∼60 | OpenStax |
| `compostos/ethane/fusao/2` | –183.3 | OpenStax |
| `compostos/ethane/ebulicao/2` | –88.6 | OpenStax |
| `compostos/propane/fusao/2` | –187.7 | OpenStax |
| `compostos/propane/ebulicao/2` | –42.1 | OpenStax |
| `compostos/butane/fusao/2` | –138.3 | OpenStax |
| `compostos/butane/ebulicao/2` | –0.5 | OpenStax |
| `compostos/pentane/fusao/2` | –129.7 | OpenStax |
| `compostos/pentane/ebulicao/2` | 36.1 | OpenStax |
| `compostos/hexane/fusao/2` | –95.3 | OpenStax |
| `compostos/hexane/ebulicao/2` | 68.7 | OpenStax |
| `compostos/heptane/fusao/2` | –90.6 | OpenStax |
| `compostos/heptane/ebulicao/2` | 98.4 | OpenStax |
| `compostos/octane/fusao/2` | –56.8 | OpenStax |
| `compostos/octane/ebulicao/2` | 125.7 | OpenStax |
| `compostos/decane/fusao/2` | –29.7 | OpenStax |
| `compostos/decane/ebulicao/2` | 174.0 | OpenStax |
| `compostos/ethylene/pKa/1` | 44 | OpenStax |
| `compostos/acetylene/pKa/1` | 25 | OpenStax |
| `compostos/phenol/pKa/3` | 9.89 | OpenStax |
| `compostos/methanol/pKa/1` | 15.5 | OpenStax |
| `compostos/methanol/pKa/2` | 15.54 | OpenStax |
| `compostos/ethanol/pKa/2` | 16.0 | OpenStax |
| `compostos/ethanol/pKa/3` | 16 | OpenStax |
| `compostos/ethanol/pKa/4` | 16.00 | OpenStax |
| `compostos/1-propanol/pKa/1` | 16.1 | OpenStax |
| `compostos/2-propanol/pKa/1` | 17.1 | OpenStax |
| `compostos/tert-butyl alcohol/pKa/1` | 18.0 | OpenStax |
| `compostos/tert-butyl alcohol/pKa/2` | 18 | OpenStax |
| `compostos/glycerol/pKa/0` | 14.1 | OpenStax |
| `compostos/formaldehyde/pKa/1` | 13.3 | OpenStax |
| `compostos/acetaldehyde/pKa/1` | 17 | OpenStax |
| `compostos/acetone/pKa/2` | 19.3 | OpenStax |
| `compostos/formic acid/pKa/1` | 3.7 | OpenStax |
| `compostos/formic acid/pKa/2` | 3.75 | OpenStax |
| `compostos/formic acid/Ka/0` | 1.8 ×× 10−4 | OpenStax |
| `compostos/formic acid/Ka/1` | 1.77 × 10–4 | OpenStax |
| `compostos/acetic acid/pKa/1` | 4.8 | OpenStax |
| `compostos/acetic acid/pKa/2` | 4.76 | OpenStax |
| `compostos/acetic acid/pKa/3` | 4.76 | OpenStax |
| `compostos/acetic acid/Ka/0` | 1.8 ×× 10−5 | OpenStax |
| `compostos/acetic acid/Ka/1` | 1.75 × 10–5 | OpenStax |
| `compostos/propionic acid/pKa/1` | 4.8 | OpenStax |
| `compostos/propionic acid/pKa/2` | 4.87 | OpenStax |
| `compostos/propionic acid/Ka/0` | 1.34 × 10–5 | OpenStax |
| `compostos/benzoic acid/pKa/2` | 4.19 | OpenStax |
| `compostos/benzoic acid/Ka/0` | 6.46 × 10–5 | OpenStax |
| `compostos/chloroacetic acid/pKa/1` | 2.8 | OpenStax |
| `compostos/trichloroacetic acid/pKa/1` | 0.5 | OpenStax |
| `compostos/trifluoroacetic acid/pKa/1` | 0.5 | OpenStax |
| `compostos/trifluoroacetic acid/pKa/2` | 0.23 | OpenStax |
| `compostos/trifluoroacetic acid/Ka/0` | 0.59 | OpenStax |
| `compostos/oxalic acid/pKa/2` | 1.2 | OpenStax |
| `compostos/oxalic acid/pKa/3` | 3.7 | OpenStax |
| `compostos/oxalic acid/Ka/0` | 6.0 ×× 10−2 | OpenStax |
| `compostos/oxalic acid/Ka/1` | 6.1 ×× 10−5 | OpenStax |
| `compostos/ethyl acetate/pKa/1` | 25 | OpenStax |
| `compostos/methylamine/pKa/1` | 10.64 | OpenStax |
| `compostos/methylamine/Kb/0` | 4.4 ×× 10−4 | OpenStax |
| `compostos/dimethylamine/Kb/0` | 5.9 ×× 10−4 | OpenStax |
| `compostos/trimethylamine/Kb/0` | 6.3 ×× 10−5 | OpenStax |
| `compostos/ethylamine/pKa/1` | 10.75 | OpenStax |
| `compostos/ethylamine/pKa/2` | 36 | OpenStax |
| `compostos/aniline/pKa/1` | 4.63 | OpenStax |
| `compostos/aniline/Kb/0` | 4.3 ×× 10−10 | OpenStax |
| `compostos/ammonia/pKa/2` | 36 | OpenStax |
| `compostos/ammonia/pKa/3` | 9.26 | OpenStax |
| `compostos/ammonia/Kb/0` | 1.8 ×× 10−5 | OpenStax |
| `compostos/maleic acid/pKa/2` | 1.9 | OpenStax |
| `compostos/maleic acid/pKa/3` | 6.3 | OpenStax |
| `compostos/L-alanine/massa_molar/2` | 89 | OpenStax |
| `compostos/L-alanine/pKa/2` | 2.34 | OpenStax |
| `compostos/L-alanine/pKa/3` | 9.69 | OpenStax |
| `compostos/glycine/massa_molar/2` | 75 | OpenStax |
| `compostos/glycine/pKa/2` | 2.34 | OpenStax |
| `compostos/glycine/pKa/3` | 9.60 | OpenStax |
| `compostos/D-glucose/pKa/0` | 12.3 | OpenStax |
| `alcanos_isomeros/C1/2` | 1 | OpenStax |
| `alcanos_isomeros/C2/2` | 1 | OpenStax |
| `alcanos_isomeros/C3/2` | 1 | OpenStax |
| `alcanos_isomeros/C4/2` | 2 | OpenStax |
| `alcanos_isomeros/C5/2` | 3 | OpenStax |
| `alcanos_isomeros/C6/2` | 5 | OpenStax |
| `alcanos_isomeros/C6/3` | 5 | OpenStax |
| `alcanos_isomeros/C7/2` | 9 | OpenStax |
| `alcanos_isomeros/C7/3` | 9 | OpenStax |
| `alcanos_isomeros/C8/2` | 18 | OpenStax |
| `alcanos_isomeros/C8/3` | 18 | OpenStax |
| `alcanos_isomeros/C9/2` | 35 | OpenStax |
| `alcanos_isomeros/C9/3` | 35 | OpenStax |
| `alcanos_isomeros/C10/2` | 75 | OpenStax |
| `alcanos_isomeros/C10/3` | 75 | OpenStax |
| `alcanos_isomeros/C1_a_C3_frase/0` | With one carbon and four hydrogens, only one structure is possible: m… | OpenStax |
| `alcanos_isomeros/C1_a_C3_frase/1` | Similarly, there is only one combination of two carbons with six hydr… | OpenStax |
| `alcanos_isomeros/C1_a_C3_frase/3` | Compounds like butane and isobutane, whose atoms are connected differ… | OpenStax |
| `alcanos_isomeros/C1_a_C3_frase/4` | Constitutional isomers (Section 3.2, Section 3.6, Section 5.9): Isome… | OpenStax |
| `ligacoes/C-C simples/comprimento/2` | 1.54 | OpenStax |
| `ligacoes/C-C simples/comprimento/3` | 153 | OpenStax |
| `ligacoes/C-C simples/energia/0` | 345 | OpenStax |
| `ligacoes/C-C simples/energia/1` | 377 | OpenStax |
| `ligacoes/C=C dupla/comprimento/2` | 1.34 | OpenStax |
| `ligacoes/C=C dupla/comprimento/3` | 134 | OpenStax |
| `ligacoes/C=C dupla/energia/0` | 611 | OpenStax |
| `ligacoes/C=C dupla/energia/1` | 728 | OpenStax |
| `ligacoes/C≡C tripla/comprimento/2` | 1.20 | OpenStax |
| `ligacoes/C≡C tripla/comprimento/3` | 120 | OpenStax |
| `ligacoes/C≡C tripla/energia/0` | 837 | OpenStax |
| `ligacoes/C≡C tripla/energia/1` | 965 | OpenStax |
| `ligacoes/C-H/comprimento/4` | 109 | OpenStax |
| `ligacoes/C-H/comprimento/5` | 108.7 | OpenStax |
| `ligacoes/C-H/comprimento/6` | 106 | OpenStax |
| `ligacoes/C-H/energia/1` | 415 | OpenStax |
| `ligacoes/C-H/energia/2` | 415 | OpenStax |
| `ligacoes/C-H/energia/3` | 439 | OpenStax |
| `ligacoes/C-H/energia/4` | 464 | OpenStax |
| `ligacoes/C-H/energia/5` | 558 | OpenStax |
| `ligacoes/C-C benzeno/comprimento/2` | 139 | OpenStax |
| `ligacoes/C-C benzeno/comprimento/3` | 139 | OpenStax |
| `ligacoes/C-C benzeno/frases/1` | Further evidence for the unusual nature of benzene is that all its ca… | OpenStax |
| `ligacoes/C-C benzeno/frases/2` | All C–C–C bond angles are 120°, all six carbon atoms are sp2-hybridiz… | OpenStax |
| `ligacoes/hibridizacao_e_angulos/sp3_109,5/0` | 109.5 | OpenStax |
| `ligacoes/hibridizacao_e_angulos/sp3_109,5/1` | 109.5 | OpenStax |
| `ligacoes/hibridizacao_e_angulos/sp2_120/0` | 120 | OpenStax |
| `ligacoes/hibridizacao_e_angulos/sp2_120/1` | 120 | OpenStax |
| `ligacoes/hibridizacao_e_angulos/sp2_120/2` | 120 | OpenStax |
| `ligacoes/hibridizacao_e_angulos/sp_180/0` | 180 | OpenStax |
| `ligacoes/hibridizacao_e_angulos/sp_180/1` | 180 | OpenStax |
| `ligacoes/hibridizacao_e_angulos/sp_180/2` | 180 | OpenStax |
| `ligacoes/hibridizacao_e_angulos/angulos_reais_etileno/0` | (The actual values are 117.4° for the H–C–H bond angle and 121.3° for… | OpenStax |
| `ligacoes/regra_de_Huckel/1` | According to a theory devised in 1931 by the German physicist Erich H… | OpenStax |
| `ligacoes/regra_de_Huckel/2` | In other words, only molecules with 2, 6, 10, 14, 18, π electrons can… | OpenStax |
| `ligacoes/regra_de_Huckel/3` | Hückel 4n + 2 rule (Section 15.3): A rule stating that monocyclic con… | OpenStax |
| `ligacoes/regra_de_Huckel/5` | Benzene has six π electrons (4n + 2 = 6 when n = 1) and is aromatic. | OpenStax |
| `regras/Markovnikov/1` | In the addition of HX to an alkene, the H attaches to the carbon with… | OpenStax |
| `regras/Markovnikov/2` | In the addition of HX to an alkene, the more highly substituted carbo… | OpenStax |
| `regras/Markovnikov/3` | Markovnikov’s rule (Section 7.8): A guide for determining the regioch… | OpenStax |
| `regras/Zaitsev/2` | Zaitsev’s rule (Section 11.7): A rule stating that E2 elimination rea… | OpenStax |
| `regras/Zaitsev/3` | These elimination reactions usually give a mixture of alkene products… | OpenStax |
| `regras/Zaitsev/4` | According to Zaitsev’s rule, formulated in 1875 by the Russian chemis… | OpenStax |
| `regras/SN1/0` | SN1 reaction (Section 11.4): A unimolecular nucleophilic substitution… | OpenStax |
| `regras/SN1/1` | In the SN1 reaction, the substrate spontaneously dissociates to a car… | OpenStax |
| `regras/SN1/2` | As a result, SN1 reactions are kinetically first-order and take place… | OpenStax |
| `regras/SN1/3` | They are most favored for tertiary substrates. | OpenStax |
| `regras/SN1/4` | Because the reaction goes through an achiral intermediate, an enantio… | OpenStax |
| `regras/SN1/9` | This stability order of carbocations is the same as the order of SN1 … | OpenStax |
| `regras/SN2/0` | SN2 reaction (Section 11.2): A bimolecular nucleophilic substitution … | OpenStax |
| `regras/SN2/1` | The essential feature of the SN2 mechanism is that it takes place in … | OpenStax |
| `regras/SN2/2` | In the SN2 reaction, the entering nucleophile approaches the halide f… | OpenStax |
| `regras/SN2/3` | Thus, SN2 reactions are favored for primary and secondary substrates. | OpenStax |
| `regras/SN2/4` | Methyl halides are by far the most reactive substrates in SN2 reactio… | OpenStax |
| `regras/SN2/5` | As a result, SN2 reactions occur only at relatively unhindered sites … | OpenStax |
| `regras/E1/0` | E1 reaction (Section 11.10): A unimolecular elimination reaction in w… | OpenStax |
| `regras/E1/1` | In the E1 reaction, C–X bond-breaking occurs first. | OpenStax |
| `regras/E1/2` | The substrate dissociates to yield a carbocation in the slow rate-lim… | OpenStax |
| `regras/E2/0` | E2 reaction (Section 11.8): A bimolecular elimination reaction in whi… | OpenStax |
| `regras/E2/1` | In the E2 reaction, C–H and C–X bond-breaking occur simultaneously wh… | OpenStax |
| `regras/E2/2` | The reaction shows second-order kinetics and a deuterium isotope effe… | OpenStax |
| `regras/resumo_SN_E_por_substrato/0` | Primary alkyl halides SN2 substitution occurs if a good nucleophile i… | OpenStax |
| `regras/resumo_SN_E_por_substrato/1` | Secondary alkyl halides SN2 substitution occurs if a weakly basic nuc… | OpenStax |
| `regras/resumo_SN_E_por_substrato/2` | Tertiary alkyl halides E2 elimination occurs when a base is used, but… | OpenStax |
| `regras/estabilidade_carbocations/0` | Thermodynamic measurements show that, indeed, the stability of carboc… | OpenStax |
| `regras/estabilidade_carbocations/1` | Carbocation (Section 6.4, Section 7.9): A carbon cation, or substance… | OpenStax |
| `regras/estabilidade_carbocations/3` | Tertiary alcohols react fastest because they give the most stable car… | OpenStax |
| `regras/orto-para_e_meta_dirigentes/0` | Substituents can be classified into three groups, as shown in Figure … | OpenStax |
| `regras/orto-para_e_meta_dirigentes/1` | There are no meta-directing activators. | OpenStax |
| `regras/orto-para_e_meta_dirigentes/2` | All meta-directing groups are strongly deactivating, and most ortho- … | OpenStax |
| `regras/orto-para_e_meta_dirigentes/3` | The halogens are unique in being ortho- and para-directing but weakly… | OpenStax |
| `regras/orto-para_e_meta_dirigentes/4` | All activating groups are ortho- and para-directing, and all deactiva… | OpenStax |
| `regras/orto-para_e_meta_dirigentes/5` | According to Figure 16.12, an alkyl substituent is ortho- and para-di… | OpenStax |
| `regras/orto-para_e_meta_dirigentes/6` | / –NO2 / 7 / 91 / 2 | OpenStax |
| `regras/orto-para_e_meta_dirigentes/7` | / –CO2H / 22 / 76 / 2 | OpenStax |
| `regras/orto-para_e_meta_dirigentes/8` | / –CN / 17 / 81 / 2 | OpenStax |
| `regras/orto-para_e_meta_dirigentes/9` | / –CHO / 19 / 72 / 9 | OpenStax |
| `regras/orto-para_e_meta_dirigentes/10` | / –COCH3 / 26 / 72 / 2 | OpenStax |
| `regras/orto-para_e_meta_dirigentes/11` | / –Cl / 35 / 1 / 64 | OpenStax |
| `regras/orto-para_e_meta_dirigentes/12` | / –Br / 43 / 1 / 56 | OpenStax |
| `regras/orto-para_e_meta_dirigentes/13` | / –CH3 / 63 / 3 / 34 | OpenStax |
| `regras/orto-para_e_meta_dirigentes/14` | / –OH / 50 / 0 / 50 | OpenStax |
| `regras/orto-para_e_meta_dirigentes/15` | / –NHCOCH3 / 19 / 2 / 79 | OpenStax |
| `regras/halogenacao_radicalar/0` | Three kinds of steps are required in radical substitution reactions: … | OpenStax |
| `regras/halogenacao_radicalar/1` | As we saw briefly in Section 6.6, simple alkyl halides can sometimes … | OpenStax |
| `regras/halogenacao_radicalar/6` | Initiator (Section 8.10, Section 31.1): A substance that is used to i… | OpenStax |
| `regras/halogenacao_radicalar/7` | Propagation step (Section 8.10): A step in a radical chain reaction t… | OpenStax |
| `regras/halogenacao_radicalar/8` | Chain reaction (Section 6.6): A reaction that, once initiated, sustai… | OpenStax |
| `regras/halogenacao_radicalar/9` | Radical reactions (Section 6.2, Section 6.3): Reactions in which bond… | OpenStax |
| `regras/carbono_quiral_estereocentro/0` | Chirality center (Section 5.2): An atom (usually carbon) that is bond… | OpenStax |
| `regras/carbono_quiral_estereocentro/1` | Chiral (Section 5.2): Having handedness. Chiral molecules are those t… | OpenStax |
| `regras/enantiomeros/0` | Enantiomers (Section 5.1): Stereoisomers of a chiral substance that h… | OpenStax |
| `regras/enantiomeros/2` | Optical isomers (Section 5.4): An alternative name for enantiomers. O… | OpenStax |
| `regras/diastereoisomeros/0` | Diastereomers (Section 5.6): Non–mirror-image stereoisomers; diastere… | OpenStax |
| `regras/mistura_racemica/0` | Racemate (Section 5.8): A mixture consisting of equal parts (+) and (… | OpenStax |
| `regras/composto_meso/0` | Meso compounds (Section 5.7): Compounds that contain chirality center… | OpenStax |
| `regras/maximo_2^n_estereoisomeros/0` | As a general rule, a molecule with n chirality centers can have up to… | OpenStax |
| `testes_e_reacoes/Tollens/2` | Tollens’ reagent (Section 25.6): A solution of Ag2O in aqueous ammoni… | OpenStax |
| `testes_e_reacoes/Tollens/3` | Historically, the oxidation of an aldose with either Ag+ in aqueous a… | OpenStax |
| `testes_e_reacoes/Tollens/4` | Aldehydes are easily oxidized to yield carboxylic acids, but ketones … | OpenStax |
| `testes_e_reacoes/Fehling_Benedict/5` | All aldoses are reducing sugars because they contain an aldehyde grou… | OpenStax |
| `testes_e_reacoes/agua_de_bromo/4` | Bromine and chlorine add rapidly to alkenes to yield 1,2-dihalides, a… | OpenStax |
| `testes_e_reacoes/oxidacao_de_alcoois/0` | Primary alcohols are oxidized either to aldehydes or carboxylic acids… | OpenStax |
| `testes_e_reacoes/oxidacao_de_alcoois/1` | Primary alcohols are oxidized to carboxylic acids by heating with KMn… | OpenStax |
| `testes_e_reacoes/oxidacao_de_alcoois/2` | An aldehyde is involved as an intermediate in the KMnO4 reaction but … | OpenStax |
| `testes_e_reacoes/oxidacao_de_alcoois/3` | Aldehydes are commonly prepared by the oxidation of alcohols whose –O… | OpenStax |
| `testes_e_reacoes/oxidacao_de_alcoois/4` | Alcohols that have their –OH groups in the middle of the chain are ne… | OpenStax |
| `testes_e_reacoes/oxidacao_de_alcoois/5` | An alcohol with its –OH group bonded to a carbon atom that is bonded … | OpenStax |
| `testes_e_reacoes/oxidacao_de_alcoois/6` | An alcohol with its –OH group attached to two other carbon atoms will… | OpenStax |
| `testes_e_reacoes/ozonolise/4` | The net result of the ozonolysis/reduction sequence is that the C═CC═… | OpenStax |
| `testes_e_reacoes/ozonolise/5` | Ozonide (Section 8.8): The product initially formed by addition of oz… | OpenStax |
| `testes_e_reacoes/esterificacao_de_Fischer/2` | Fischer esterification reaction (Section 21.3): The acid-catalyzed nu… | OpenStax |
| `testes_e_reacoes/esterificacao_de_Fischer/3` | All steps are reversible, and the reaction typically has an equilibri… | OpenStax |
| `testes_e_reacoes/esterificacao_de_Fischer/4` | Thus, the reaction can be driven in either direction by the choice of… | OpenStax |
| `testes_e_reacoes/saponificacao/2` | Saponification (Section 21.6, Section 27.2): An old term for the base… | OpenStax |
| `testes_e_reacoes/saponificacao/3` | Chemically, soap is a mixture of the sodium or potassium salts of the… | OpenStax |
| `testes_e_reacoes/saponificacao/4` | Ester hydrolysis in basic solution is called saponification, after th… | OpenStax |
| `testes_e_reacoes/hidrogenacao_catalitica/1` | Alkenes react with H2 in the presence of a metal catalyst such as pal… | OpenStax |
| `testes_e_reacoes/hidrogenacao_catalitica/2` | Platinum and palladium are the most common laboratory catalysts for a… | OpenStax |
| `testes_e_reacoes/hidrogenacao_catalitica/4` | Hydrogenated (Section 6.11): Addition of hydrogen to a double or trip… | OpenStax |
| `testes_e_reacoes/desidratacao_de_alcoois/0` | For example, when ethanol is treated with a limited amount of sulfuri… | OpenStax |
| `testes_e_reacoes/desidratacao_de_alcoois/6` | Dehydration (Section 8.1, Section 12.3, Section 17.6): The loss of wa… | OpenStax |
| `testes_e_reacoes/desidratacao_de_alcoois/7` | Diethyl ether and other simple symmetrical ethers are prepared indust… | OpenStax |
| `testes_e_reacoes/desidratacao_de_alcoois/8` | Unfortunately, this method is limited to use with primary alcohols be… | OpenStax |
| `testes_e_reacoes/Friedel-Crafts/6` | Friedel–Crafts reaction (Section 16.3): An electrophilic aromatic sub… | OpenStax |
| `testes_e_reacoes/Friedel-Crafts/7` | in the presence of AlCl3 to generate a carbocation electrophile, R+. | OpenStax |
| `testes_e_reacoes/Friedel-Crafts/8` | Aluminum chloride catalyzes the reaction by helping the alkyl halide … | OpenStax |
| `testes_e_reacoes/Friedel-Crafts/9` | Just as an aromatic ring is alkylated by reaction with an alkyl chlor… | OpenStax |
| `testes_e_reacoes/nitracao_do_benzeno/3` | Aromatic rings are nitrated by reaction with a mixture of concentrate… | OpenStax |
| `testes_e_reacoes/nitracao_do_benzeno/4` | The electrophile is the nitronium ion, NO2+, which is formed from HNO… | OpenStax |
| `testes_e_reacoes/nitracao_do_benzeno/5` | Nitration (Section 16.2): The substitution of a nitro group onto an a… | OpenStax |
| `testes_e_reacoes/craqueamento/1` | Cracking (Chapter 3 Chemistry Matters): A process used in petroleum r… | OpenStax |
| `testes_e_reacoes/craqueamento/2` | One of these methods, catalytic cracking, involves taking the high-bo… | OpenStax |
| `testes_e_reacoes/octanagem/0` | Heptane, a particularly bad fuel, is assigned a base value of 0 octan… | OpenStax |
| `testes_e_reacoes/octanagem/1` | The octane number of a fuel is the measure by which its antiknock pro… | OpenStax |
| `testes_e_reacoes/octanagem/2` | It was recognized long ago that straight-chain hydrocarbons are far m… | OpenStax |
| `testes_e_reacoes/octanagem/6` | 0 | OpenStax |
| `testes_e_reacoes/octanagem/7` | 100 | OpenStax |
| `petroleo/frase_geral/0` | Petroleum refining begins by fractional distillation of crude oil int… | OpenStax |
| `petroleo/frase_geral/1` | Further distillation under reduced pressure then yields lubricating o… | OpenStax |
| `petroleo/gasolina_nafta/0` | straight-run gasoline (bp 30–200 °C) | OpenStax |
| `petroleo/querosene/0` | kerosene (bp 175–300 °C) | OpenStax |
| `petroleo/querosene/5` | high-boiling kerosene cut (C11–C14) | OpenStax |
| `petroleo/diesel/0` | heating oil, or diesel fuel (bp 275–400 °C) | OpenStax |
| `petroleo/oleo_lubrificante_e_parafina/0` | Further distillation under reduced pressure then yields lubricating o… | OpenStax |

## Módulo I: Bioquímica e ambiental (`tools/quimica/dadosI.json`)

Entradas: OpenStax 516.

### Páginas usadas

| Origem | Fonte (como está no arquivo de dados) | Entradas |
|---|---|---|
| OpenStax | [OpenStax Organic Chemistry: 26-1-structures-of-amino-acids](<https://openstax.org/books/organic-chemistry/pages/26-1-structures-of-amino-acids>) | 189 |
| OpenStax | [OpenStax Organic Chemistry: c-glossary](<https://openstax.org/books/organic-chemistry/pages/c-glossary>) | 59 |
| OpenStax | [OpenStax Organic Chemistry: 27-1-waxes-fats-and-oils](<https://openstax.org/books/organic-chemistry/pages/27-1-waxes-fats-and-oils>) | 30 |
| OpenStax | [OpenStax Organic Chemistry: 8-10-radical-additions-to-alkenes-chain-growth-polymers](<https://openstax.org/books/organic-chemistry/pages/8-10-radical-additions-to-alkenes-chain-growth-polymers>) | 21 |
| OpenStax | [OpenStax Biology 2e: 46-3-biogeochemical-cycles](<https://openstax.org/books/biology-2e/pages/46-3-biogeochemical-cycles>) | 19 |
| OpenStax | [OpenStax Biology 2e: 3-2-carbohydrates](<https://openstax.org/books/biology-2e/pages/3-2-carbohydrates>) | 15 |
| OpenStax | [OpenStax Organic Chemistry: 25-9-polysaccharides-and-their-synthesis](<https://openstax.org/books/organic-chemistry/pages/25-9-polysaccharides-and-their-synthesis>) | 10 |
| OpenStax | [OpenStax Biology 2e: 3-3-lipids](<https://openstax.org/books/biology-2e/pages/3-3-lipids>) | 9 |
| OpenStax | [OpenStax Biology 2e: 3-4-proteins](<https://openstax.org/books/biology-2e/pages/3-4-proteins>) | 9 |
| OpenStax | [OpenStax Organic Chemistry: 25-8-disaccharides](<https://openstax.org/books/organic-chemistry/pages/25-8-disaccharides>) | 9 |
| OpenStax | [OpenStax Organic Chemistry: 21-9-polyamides-and-polyesters-step-growth-polymers](<https://openstax.org/books/organic-chemistry/pages/21-9-polyamides-and-polyesters-step-growth-polymers>) | 8 |
| OpenStax | [OpenStax Organic Chemistry: 27-2-soap](<https://openstax.org/books/organic-chemistry/pages/27-2-soap>) | 8 |
| OpenStax | [OpenStax Organic Chemistry: 31-1-chain-growth-polymers](<https://openstax.org/books/organic-chemistry/pages/31-1-chain-growth-polymers>) | 8 |
| OpenStax | [OpenStax Organic Chemistry: 31-4-step-growth-polymers](<https://openstax.org/books/organic-chemistry/pages/31-4-step-growth-polymers>) | 8 |
| OpenStax | [OpenStax Biology 2e: 3-5-nucleic-acids](<https://openstax.org/books/biology-2e/pages/3-5-nucleic-acids>) | 7 |
| OpenStax | [OpenStax Organic Chemistry: 26-9-protein-structure](<https://openstax.org/books/organic-chemistry/pages/26-9-protein-structure>) | 7 |
| OpenStax | [OpenStax Biology 2e: 14-2-dna-structure-and-sequencing](<https://openstax.org/books/biology-2e/pages/14-2-dna-structure-and-sequencing>) | 6 |
| OpenStax | [OpenStax Chemistry 2e: 12-7-catalysis](<https://openstax.org/books/chemistry-2e/pages/12-7-catalysis>) | 6 |
| OpenStax | [OpenStax Chemistry 2e: 5-3-enthalpy](<https://openstax.org/books/chemistry-2e/pages/5-3-enthalpy>) | 6 |
| OpenStax | [OpenStax Organic Chemistry: 14-6-diene-polymers-natural-and-synthetic-rubbers](<https://openstax.org/books/organic-chemistry/pages/14-6-diene-polymers-natural-and-synthetic-rubbers>) | 6 |
| OpenStax | [OpenStax Organic Chemistry: 28-2-base-pairing-in-dna](<https://openstax.org/books/organic-chemistry/pages/28-2-base-pairing-in-dna>) | 6 |
| OpenStax | [OpenStax Chemistry 2e: 14-2-ph-and-poh](<https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh>) | 5 |
| OpenStax | [OpenStax Microbiology: 8-7-biogeochemical-cycles](<https://openstax.org/books/microbiology/pages/8-7-biogeochemical-cycles>) | 5 |
| OpenStax | [OpenStax Organic Chemistry: 28-1-nucleotides-and-nucleic-acids](<https://openstax.org/books/organic-chemistry/pages/28-1-nucleotides-and-nucleic-acids>) | 5 |
| OpenStax | [OpenStax Biology 2e: 15-1-the-genetic-code](<https://openstax.org/books/biology-2e/pages/15-1-the-genetic-code>) | 4 |
| OpenStax | [OpenStax Biology 2e: 6-5-enzymes](<https://openstax.org/books/biology-2e/pages/6-5-enzymes>) | 4 |
| OpenStax | [OpenStax Chemistry 2e: 13-3-shifting-equilibria-le-chateliers-principle](<https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle>) | 4 |
| OpenStax | [OpenStax Organic Chemistry: 25-1-classification-of-carbohydrates](<https://openstax.org/books/organic-chemistry/pages/25-1-classification-of-carbohydrates>) | 4 |
| OpenStax | [OpenStax Biology 2e: 6-4-atp-adenosine-triphosphate](<https://openstax.org/books/biology-2e/pages/6-4-atp-adenosine-triphosphate>) | 3 |
| OpenStax | [OpenStax Chemistry 2e: 11-3-solubility](<https://openstax.org/books/chemistry-2e/pages/11-3-solubility>) | 3 |
| OpenStax | [OpenStax Chemistry 2e: 18-9-occurrence-preparation-and-compounds-of-oxygen](<https://openstax.org/books/chemistry-2e/pages/18-9-occurrence-preparation-and-compounds-of-oxygen>) | 3 |
| OpenStax | [OpenStax Organic Chemistry: 28-5-translation-of-rna-protein-biosynthesis](<https://openstax.org/books/organic-chemistry/pages/28-5-translation-of-rna-protein-biosynthesis>) | 3 |
| OpenStax | [OpenStax Organic Chemistry: 31-7-polymer-structure-and-physical-properties](<https://openstax.org/books/organic-chemistry/pages/31-7-polymer-structure-and-physical-properties>) | 3 |
| OpenStax | [OpenStax Biology 2e: 44-5-climate-and-the-effects-of-global-climate-change](<https://openstax.org/books/biology-2e/pages/44-5-climate-and-the-effects-of-global-climate-change>) | 2 |
| OpenStax | [OpenStax Biology 2e: 46-2-energy-flow-through-ecosystems](<https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems>) | 2 |
| OpenStax | [OpenStax Organic Chemistry: 25-6-reactions-of-monosaccharides](<https://openstax.org/books/organic-chemistry/pages/25-6-reactions-of-monosaccharides>) | 2 |
| OpenStax | [OpenStax Organic Chemistry: 26-2-amino-acids-and-the-henderson-hasselbalch-equation-isoel…](<https://openstax.org/books/organic-chemistry/pages/26-2-amino-acids-and-the-henderson-hasselbalch-equation-isoelectric-points>) | 2 |
| OpenStax | [OpenStax Organic Chemistry: 29-1-an-overview-of-metabolism-and-biochemical-energy](<https://openstax.org/books/organic-chemistry/pages/29-1-an-overview-of-metabolism-and-biochemical-energy>) | 2 |
| OpenStax | [OpenStax Organic Chemistry: 31-3-copolymers](<https://openstax.org/books/organic-chemistry/pages/31-3-copolymers>) | 2 |
| OpenStax | [OpenStax Biology 2e: 7-5-metabolism-without-oxygen](<https://openstax.org/books/biology-2e/pages/7-5-metabolism-without-oxygen>) | 1 |
| OpenStax | [OpenStax Biology 2e: 8-1-overview-of-photosynthesis](<https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis>) | 1 |
| OpenStax | [OpenStax Chemistry 2e: 18-7-occurrence-preparation-and-properties-of-nitrogen](<https://openstax.org/books/chemistry-2e/pages/18-7-occurrence-preparation-and-properties-of-nitrogen>) | 1 |
| OpenStax | [OpenStax Chemistry 2e: 20-4-amines-and-amides](<https://openstax.org/books/chemistry-2e/pages/20-4-amines-and-amides>) | 1 |
| OpenStax | [OpenStax Chemistry 2e: 9-1-gas-pressure](<https://openstax.org/books/chemistry-2e/pages/9-1-gas-pressure>) | 1 |
| OpenStax | [OpenStax Microbiology: 7-2-carbohydrates](<https://openstax.org/books/microbiology/pages/7-2-carbohydrates>) | 1 |
| OpenStax | [OpenStax Microbiology: 7-3-lipids](<https://openstax.org/books/microbiology/pages/7-3-lipids>) | 1 |
| OpenStax | [OpenStax Microbiology: 8-4-fermentation](<https://openstax.org/books/microbiology/pages/8-4-fermentation>) | 1 |
| OpenStax | [OpenStax Organic Chemistry: 25-5-cyclic-structures-of-monosaccharides-anomers](<https://openstax.org/books/organic-chemistry/pages/25-5-cyclic-structures-of-monosaccharides-anomers>) | 1 |
| OpenStax | [OpenStax Organic Chemistry: 26-10-enzymes-and-coenzymes](<https://openstax.org/books/organic-chemistry/pages/26-10-enzymes-and-coenzymes>) | 1 |
| OpenStax | [OpenStax Organic Chemistry: 26-4-peptides-and-proteins](<https://openstax.org/books/organic-chemistry/pages/26-4-peptides-and-proteins>) | 1 |
| OpenStax | [OpenStax Organic Chemistry: 27-3-phospholipids](<https://openstax.org/books/organic-chemistry/pages/27-3-phospholipids>) | 1 |

### Entradas

| Chave no arquivo | Valor | Origem |
|---|---|---|
| `polimeros/polietileno/monomero/0` | Ethylene | OpenStax |
| `polimeros/polietileno/tipo_de_polimerizacao/0` | Chain-growth polymers are produced by chain-reaction polymerization i… | OpenStax |
| `polimeros/polietileno/tipo_de_polimerizacao/1` | Table 8.1 Some Alkene Polymers and Their Uses | OpenStax |
| `polimeros/polietileno/monomero_formula/0` | H2C═CH2H2C═CH2 | OpenStax |
| `polimeros/polipropileno/monomero/1` | Propene (propylene) | OpenStax |
| `polimeros/polipropileno/tipo_de_polimerizacao/1` | Chain-growth polymers are produced by chain-reaction polymerization i… | OpenStax |
| `polimeros/polipropileno/tipo_de_polimerizacao/2` | Table 8.1 Some Alkene Polymers and Their Uses | OpenStax |
| `polimeros/polipropileno/monomero_formula/0` | H2C═CHCH3H2C═CHCH3 | OpenStax |
| `polimeros/PVC/monomero/1` | Chloroethylene (vinyl chloride) | OpenStax |
| `polimeros/PVC/tipo_de_polimerizacao/0` | Chain-growth polymers are produced by chain-reaction polymerization i… | OpenStax |
| `polimeros/PVC/tipo_de_polimerizacao/1` | Table 8.1 Some Alkene Polymers and Their Uses | OpenStax |
| `polimeros/PVC/monomero_formula/0` | H2C═CHClH2C═CHCl | OpenStax |
| `polimeros/poliestireno/monomero/1` | Styrene | OpenStax |
| `polimeros/poliestireno/tipo_de_polimerizacao/1` | Chain-growth polymers are produced by chain-reaction polymerization i… | OpenStax |
| `polimeros/poliestireno/tipo_de_polimerizacao/2` | Table 8.1 Some Alkene Polymers and Their Uses | OpenStax |
| `polimeros/poliestireno/monomero_formula/0` | H2C═CHC6H5H2C═CHC6H5 | OpenStax |
| `polimeros/PTFE/monomero/1` | Tetrafluoroethylene | OpenStax |
| `polimeros/PTFE/tipo_de_polimerizacao/0` | Chain-growth polymers are produced by chain-reaction polymerization i… | OpenStax |
| `polimeros/PTFE/tipo_de_polimerizacao/1` | Table 8.1 Some Alkene Polymers and Their Uses | OpenStax |
| `polimeros/PTFE/monomero_formula/0` | F2C═CF2F2C═CF2 | OpenStax |
| `polimeros/PMMA/monomero/1` | Methyl methacrylate | OpenStax |
| `polimeros/PMMA/tipo_de_polimerizacao/0` | Chain-growth polymers are produced by chain-reaction polymerization i… | OpenStax |
| `polimeros/PMMA/tipo_de_polimerizacao/1` | Table 8.1 Some Alkene Polymers and Their Uses | OpenStax |
| `polimeros/poliacrilonitrila/monomero/1` | Acrylonitrile | OpenStax |
| `polimeros/poliacrilonitrila/tipo_de_polimerizacao/0` | Chain-growth polymers are produced by chain-reaction polymerization i… | OpenStax |
| `polimeros/poliacrilonitrila/tipo_de_polimerizacao/1` | Table 8.1 Some Alkene Polymers and Their Uses | OpenStax |
| `polimeros/poliacrilonitrila/monomero_formula/0` | H2C═CHCNH2C═CHCN | OpenStax |
| `polimeros/PET/monomero/1` | The most generally useful polyester is made by reaction between dimet… | OpenStax |
| `polimeros/PET/tipo_de_polimerizacao/1` | Dacron, Mylar, Terylene | OpenStax |
| `polimeros/PET/tipo_de_polimerizacao/2` | Step-growth polymers are produced by reactions in which each bond in … | OpenStax |
| `polimeros/nylon_66/monomero/1` | For instance, nylon 66 is prepared by reaction of adipic acid (hexane… | OpenStax |
| `polimeros/nylon_66/tipo_de_polimerizacao/1` | Nylon 66 | OpenStax |
| `polimeros/nylon_66/tipo_de_polimerizacao/2` | Step-growth polymers are produced by reactions in which each bond in … | OpenStax |
| `polimeros/nylon_6/tipo_de_polimerizacao/1` | Nylon 6, Perlon | OpenStax |
| `polimeros/nylon_6/tipo_de_polimerizacao/2` | Step-growth polymers are produced by reactions in which each bond in … | OpenStax |
| `polimeros/kevlar/monomero/1` | Kevlar (Figure 20.22) is a synthetic polymer made from two monomers 1… | OpenStax |
| `polimeros/poliuretano/monomero/1` | A urethane is typically prepared by nucleophilic addition reaction of… | OpenStax |
| `polimeros/poliuretano/tipo_de_polimerizacao/1` | Polyurethane, Spandex | OpenStax |
| `polimeros/poliuretano/tipo_de_polimerizacao/2` | Step-growth polymers are produced by reactions in which each bond in … | OpenStax |
| `polimeros/policarbonato/monomero/1` | Polycarbonates are like polyesters, but their carbonyl group is linke… | OpenStax |
| `polimeros/policarbonato/tipo_de_polimerizacao/0` | Lexan, polycarbonate | OpenStax |
| `polimeros/policarbonato/tipo_de_polimerizacao/1` | Step-growth polymers are produced by reactions in which each bond in … | OpenStax |
| `polimeros/borracha_natural/monomero/1` | Rubber is a naturally occurring diene polymer of isoprene (2-methyl-1… | OpenStax |
| `polimeros/borracha_natural/tipo_de_polimerizacao/0` | Rubber is a naturally occurring diene polymer of isoprene (2-methyl-1… | OpenStax |
| `polimeros/borracha_natural/tipo_de_polimerizacao/1` | Note that the polymerization is a 1,4 addition of the growing chain t… | OpenStax |
| `polimeros/neopreno/monomero/1` | Chloroprene (2-chloro-1,3-butadiene) is polymerized to yield neoprene… | OpenStax |
| `polimeros/SBR/monomero/1` | Styrene 1,3-Butadiene | OpenStax |
| `polimeros/SBR/tipo_de_polimerizacao/1` | Copolymers are obtained when two or more different monomers are allow… | OpenStax |
| `polimeros/definicoes/polimero/0` | Polymer (Section 8.10, Section 21.9; Chapter 31 Introduction): A larg… | OpenStax |
| `polimeros/definicoes/polimero/1` | A polymer is a large—sometimes very large—molecule, built up by repet… | OpenStax |
| `polimeros/definicoes/monomero/0` | Monomers (Section 8.10, Section 21.9; Chapter 31 Introduction): The s… | OpenStax |
| `polimeros/definicoes/polimerizacao_por_adicao/0` | Chain-growth polymers (Section 8.10, Section 21.9, Section 31.1): Pol… | OpenStax |
| `polimeros/definicoes/polimerizacao_por_adicao/4` | Chain-growth polymers are produced by chain-reaction polymerization i… | OpenStax |
| `polimeros/definicoes/polimerizacao_por_condensacao/0` | Step-growth polymers (Section 21.9, Section 31.4): Polymers in which … | OpenStax |
| `polimeros/definicoes/polimerizacao_por_condensacao/3` | Step-growth polymers are produced by reactions in which each bond in … | OpenStax |
| `polimeros/definicoes/termoplastico/0` | Thermoplastics (Section 31.7): Polymers that have a high Tg and are h… | OpenStax |
| `polimeros/definicoes/termoplastico/2` | Thermoplastics are the polymers most people think of when the word pl… | OpenStax |
| `polimeros/definicoes/termofixo/0` | Thermosetting resins (Section 31.7): Polymers that become highly cros… | OpenStax |
| `polimeros/definicoes/termofixo/2` | Thermosetting resins are polymers that become highly cross-linked and… | OpenStax |
| `polimeros/definicoes/elastomero/0` | Elastomer (Section 31.7): An amorphous polymer that has the ability t… | OpenStax |
| `polimeros/definicoes/elastomero/2` | Elastomers are amorphous polymers that have the ability to stretch ou… | OpenStax |
| `polimeros/definicoes/copolimero/0` | Copolymers (Section 31.3): Polymers obtained when two or more differe… | OpenStax |
| `polimeros/definicoes/copolimero/1` | Homopolymers (Section 31.3): A polymer made up of identical repeating… | OpenStax |
| `polimeros/definicoes/vulcanizacao/0` | Vulcanization (Section 14.6): A technique for cross-linking and harde… | OpenStax |
| `polimeros/definicoes/vulcanizacao/1` | Both natural and synthetic rubbers are too soft and tacky to be usefu… | OpenStax |
| `polimeros/definicoes/vulcanizacao/2` | Vulcanization cross-links the rubber chains by forming carbon–sulfur … | OpenStax |
| `polimeros/definicoes/transicao_vitrea/0` | Glass transition temperature, Tg (Section 31.7): The temperature at w… | OpenStax |
| `polimeros/definicoes/transicao_vitrea/1` | Melt transition temperature, Tm (Section 31.7): The temperature at wh… | OpenStax |
| `polimeros/definicoes/plastificante/0` | Plasticizers (Section 31.7): Small organic molecules added to polymer… | OpenStax |
| `polimeros/definicoes/nylon_historia/0` | The best known step-growth polymers are the polyamides, or nylons, fi… | OpenStax |
| `carboidratos/glicose/classificacao/1` | Putting it all together, glucose is an aldohexose, a six-carbon aldeh… | OpenStax |
| `carboidratos/glicose/classificacao/2` | Figure 3.5 Glucose, galactose, and fructose are all hexoses. | OpenStax |
| `carboidratos/frutose/classificacao/1` | Putting it all together, glucose is an aldohexose, a six-carbon aldeh… | OpenStax |
| `carboidratos/frutose/classificacao/2` | Glucose and galactose are aldoses, and fructose is a ketose. | OpenStax |
| `carboidratos/frutose/acucar_redutor/0` | Figure 25.9 Fructose, a ketose, is a reducing sugar because it underg… | OpenStax |
| `carboidratos/galactose/classificacao/1` | Galactose (part of lactose, or milk sugar) and fructose (found in suc… | OpenStax |
| `carboidratos/ribose/classificacao/1` | Putting it all together, glucose is an aldohexose, a six-carbon aldeh… | OpenStax |
| `carboidratos/sacarose/composicao/1` | Sucrose is a disaccharide that yields 1 equivalent of glucose and 1 e… | OpenStax |
| `carboidratos/sacarose/composicao/2` | Figure 3.7 Sucrose forms when a glucose monomer and a fructose monome… | OpenStax |
| `carboidratos/sacarose/ligacao_glicosidica/1` | These observations imply that sucrose is not a hemiacetal and that gl… | OpenStax |
| `carboidratos/sacarose/acucar_redutor/1` | Unlike most other disaccharides, sucrose is not a reducing sugar and … | OpenStax |
| `carboidratos/lactose/composicao/1` | Lactose is a disaccharide that occurs naturally in both human and cow… | OpenStax |
| `carboidratos/lactose/composicao/2` | Lactose is a disaccharide consisting of the monomers glucose and gala… | OpenStax |
| `carboidratos/lactose/ligacao_glicosidica/1` | Unlike maltose and cellobiose, however, lactose contains two differen… | OpenStax |
| `carboidratos/lactose/acucar_redutor/0` | Like maltose and cellobiose, lactose is a reducing sugar. | OpenStax |
| `carboidratos/maltose/composicao/1` | Maltose, the disaccharide obtained by enzyme-catalyzed hydrolysis of … | OpenStax |
| `carboidratos/maltose/composicao/2` | Maltose, or malt sugar, is a disaccharide formed by a dehydration rea… | OpenStax |
| `carboidratos/maltose/ligacao_glicosidica/1` | Maltose, the disaccharide obtained by enzyme-catalyzed hydrolysis of … | OpenStax |
| `carboidratos/maltose/acucar_redutor/1` | Maltose and cellobiose are both reducing sugars because the anomeric … | OpenStax |
| `carboidratos/celulose/composicao/0` | Cellulose consists of several thousand D-glucose units linked by 1→4-… | OpenStax |
| `carboidratos/celulose/composicao/1` | Figure 3.10 Cellulose is an organic compound composed of linear chain… | OpenStax |
| `carboidratos/celulose/ligacao_glicosidica/1` | Cellulose consists of several thousand D-glucose units linked by 1→4-… | OpenStax |
| `carboidratos/celulose/ligacao_glicosidica/2` | Glucose monomers comprise cellulose that β 1-4 glycosidic bonds link … | OpenStax |
| `carboidratos/amido/composicao/1` | Starch can be separated into two fractions: amylose and amylopectin. | OpenStax |
| `carboidratos/amido/ligacao_glicosidica/1` | Potatoes, corn, and cereal grains contain large amounts of starch, a … | OpenStax |
| `carboidratos/amilose/composicao/0` | Amylose accounts for about 20% by weight of starch and consists of se… | OpenStax |
| `carboidratos/amilose/ligacao_glicosidica/1` | Amylose accounts for about 20% by weight of starch and consists of se… | OpenStax |
| `carboidratos/amilopectina/composicao/0` | Amylopectin accounts for the remaining 80% of starch and is more comp… | OpenStax |
| `carboidratos/amilopectina/ligacao_glicosidica/1` | Unlike cellulose and amylose, which are linear polymers, amylopectin … | OpenStax |
| `carboidratos/amilopectina/ligacao_glicosidica/2` | Glucose starch comprises monomers that are joined by α 1-4 or α 1-6 g… | OpenStax |
| `carboidratos/glicogenio/composicao/0` | Glycogen is a polysaccharide that serves the same energy storage func… | OpenStax |
| `carboidratos/glicogenio/composicao/1` | Glycogen is the storage form of glucose in humans and other vertebrat… | OpenStax |
| `carboidratos/glicogenio/ligacao_glicosidica/1` | Like the amylopectin found in starch, glycogen contains a complex bra… | OpenStax |
| `carboidratos/definicoes/carboidrato/0` | Carbohydrates (Chapter 25 Introduction): Polyhydroxy aldehydes or ket… | OpenStax |
| `carboidratos/definicoes/carboidrato/2` | The stoichiometric formula (CH2O)n, where n is the number of carbons … | OpenStax |
| `carboidratos/definicoes/carboidrato/3` | Carbohydrates are generally classified as either simple or complex. | OpenStax |
| `carboidratos/definicoes/monossacarideo/0` | Monosaccharides (Section 25.1): Simple sugars. | OpenStax |
| `carboidratos/definicoes/monossacarideo/1` | Simple sugars (Section 25.1): Carbohydrates that cannot be broken dow… | OpenStax |
| `carboidratos/definicoes/monossacarideo/3` | Monosaccharides (mono- = “one”; sacchar- = “sweet”) are simple sugars… | OpenStax |
| `carboidratos/definicoes/aldose_cetose/0` | Aldoses (Section 25.1): A type of carbohydrate with an aldehyde funct… | OpenStax |
| `carboidratos/definicoes/aldose_cetose/1` | Ketoses (Section 25.1): Carbohydrates with a ketone functional group. | OpenStax |
| `carboidratos/definicoes/aldose_cetose/2` | If the sugar has an aldehyde group (the functional group with the str… | OpenStax |
| `carboidratos/definicoes/dissacarideo/0` | Disaccharide (Section 25.8): A carbohydrate formed by linking two sim… | OpenStax |
| `carboidratos/definicoes/dissacarideo/2` | Disaccharides (di- = “two”) form when two monosaccharides undergo a d… | OpenStax |
| `carboidratos/definicoes/polissacarideo/0` | Polysaccharides (Section 25.9): A type of carbohydrate that is made o… | OpenStax |
| `carboidratos/definicoes/ligacao_glicosidica/1` | Glycoside (Section 25.6): A cyclic acetal formed by reaction of a sug… | OpenStax |
| `carboidratos/definicoes/ligacao_glicosidica/2` | Scientists call this a glycosidic bond (Figure 3.7). | OpenStax |
| `carboidratos/definicoes/ligacao_glicosidica/3` | The name given to the covalent bond between the two monosaccharides i… | OpenStax |
| `carboidratos/definicoes/acucar_redutor/0` | Reducing sugars (Section 25.6): Sugars that reduce silver ion in the … | OpenStax |
| `carboidratos/definicoes/acucar_redutor/3` | All aldoses are reducing sugars because they contain an aldehyde grou… | OpenStax |
| `carboidratos/definicoes/anomero/0` | Anomers (Section 25.5): Cyclic stereoisomers of sugars that differ on… | OpenStax |
| `carboidratos/definicoes/anomero/1` | Anomeric center (Section 25.5): The hemiacetal carbon atom in the cyc… | OpenStax |
| `carboidratos/definicoes/anomero/3` | Mutarotation (Section 25.5): The change in optical rotation observed … | OpenStax |
| `carboidratos/definicoes/anomeros_da_glicose_proporcao/0` | For example, glucose cyclizes reversibly in aqueous solution to a 37 … | OpenStax |
| `lipideos/acidos_graxos/laurico/fusao/1` | 43.2 | OpenStax |
| `lipideos/acidos_graxos/laurico/numero_de_carbonos/0` | 12 | OpenStax |
| `lipideos/acidos_graxos/laurico/estrutura/1` | CH3(CH2)10CO2H | OpenStax |
| `lipideos/acidos_graxos/miristico/fusao/1` | 53.9 | OpenStax |
| `lipideos/acidos_graxos/miristico/numero_de_carbonos/0` | 14 | OpenStax |
| `lipideos/acidos_graxos/miristico/estrutura/1` | CH3(CH2)12CO2H | OpenStax |
| `lipideos/acidos_graxos/palmitico/fusao/1` | 63.1 | OpenStax |
| `lipideos/acidos_graxos/palmitico/numero_de_carbonos/0` | 16 | OpenStax |
| `lipideos/acidos_graxos/palmitico/estrutura/1` | CH3(CH2)14CO2H | OpenStax |
| `lipideos/acidos_graxos/estearico/fusao/1` | 68.8 | OpenStax |
| `lipideos/acidos_graxos/estearico/numero_de_carbonos/0` | 18 | OpenStax |
| `lipideos/acidos_graxos/estearico/estrutura/1` | CH3(CH2)16CO2H | OpenStax |
| `lipideos/acidos_graxos/oleico/fusao/1` | 13.4 | OpenStax |
| `lipideos/acidos_graxos/oleico/numero_de_carbonos/0` | 18 | OpenStax |
| `lipideos/acidos_graxos/oleico/estrutura/1` | (Z)-CH3(CH2)7CH═CH(CH2)7CO2H(Z)-CH3(CH2)7CH═CH(CH2)7CO2H | OpenStax |
| `lipideos/acidos_graxos/linoleico/fusao/3` | –12 | OpenStax |
| `lipideos/acidos_graxos/linoleico/numero_de_carbonos/0` | 18 | OpenStax |
| `lipideos/acidos_graxos/linoleico/estrutura/1` | (Z,Z)-CH3(CH2)4(CH═CHCH2)2(CH2)6CO2H(Z,Z)-CH3(CH2)4(CH═CHCH2)2(CH2)6C… | OpenStax |
| `lipideos/acidos_graxos/alfa_linolenico/fusao/1` | –11 | OpenStax |
| `lipideos/acidos_graxos/alfa_linolenico/numero_de_carbonos/0` | 18 | OpenStax |
| `lipideos/acidos_graxos/alfa_linolenico/estrutura/1` | (all Z)-CH3CH2(CH═CHCH2)3(CH2)6CO2H(all Z)-CH3CH2(CH═CHCH2)3(CH2)6CO2H | OpenStax |
| `lipideos/acidos_graxos/araquidonico/fusao/1` | –49.5 | OpenStax |
| `lipideos/acidos_graxos/araquidonico/numero_de_carbonos/0` | 20 | OpenStax |
| `lipideos/acidos_graxos/araquidonico/estrutura/1` | (all Z)-CH3(CH2)4(CH═CHCH2)4CH2CH2CO2H(all Z)-CH3(CH2)4(CH═CHCH2)4CH2… | OpenStax |
| `lipideos/colesterol/definicao/1` | Cholesterol is the most common steroid. | OpenStax |
| `lipideos/definicoes/lipideo/0` | Lipids (Chapter 27 Introduction): Naturally occurring substances isol… | OpenStax |
| `lipideos/definicoes/lipideo/2` | Lipids include a diverse group of compounds that are largely nonpolar… | OpenStax |
| `lipideos/definicoes/acido_graxo/0` | Fatty acids (Section 27.1): A long, straight-chain carboxylic acid fo… | OpenStax |
| `lipideos/definicoes/acido_graxo/2` | Fatty acids have a long chain of hydrocarbons to which a carboxyl gro… | OpenStax |
| `lipideos/definicoes/saturado_x_insaturado/1` | In a fatty acid chain, if there are only single bonds between neighbo… | OpenStax |
| `lipideos/definicoes/saturado_x_insaturado/2` | When the hydrocarbon chain contains a double bond, the fatty acid is … | OpenStax |
| `lipideos/definicoes/saturado_x_insaturado/5` | Polyunsaturated fatty acids (Section 27.1): Fatty acids that contain … | OpenStax |
| `lipideos/definicoes/saturado_x_insaturado/6` | The data in Table 27.1 show that unsaturated fatty acids generally ha… | OpenStax |
| `lipideos/definicoes/saturado_x_insaturado/7` | Fatty acids with hydrocarbon chains that contain only single bonds ar… | OpenStax |
| `lipideos/definicoes/triglicerideo/0` | Triacylglycerols (Section 27.1): Lipids, such as those found in anima… | OpenStax |
| `lipideos/definicoes/triglicerideo/2` | Chemically, fats and oils are triglycerides, or triacylglycerols—trie… | OpenStax |
| `lipideos/definicoes/triglicerideo/3` | Figure 3.13 Joining three fatty acids to a glycerol backbone in a deh… | OpenStax |
| `lipideos/definicoes/triglicerideo/4` | Fats (Section 27.1): Solid triacylglycerols derived from an animal so… | OpenStax |
| `lipideos/definicoes/triglicerideo/5` | Vegetable oils (Section 27.1): Liquid triacylglycerols derived from a… | OpenStax |
| `lipideos/definicoes/gordura_trans/1` | As of 2015, trans fats are no longer considered safe by the FDA and h… | OpenStax |
| `lipideos/definicoes/gordura_trans/2` | Unfortunately, the hydrogenation reaction is accompanied by some cis–… | OpenStax |
| `lipideos/definicoes/gordura_trans/3` | If the hydrogen atoms are on two different planes, it is a trans fat. | OpenStax |
| `lipideos/definicoes/hidrogenacao/1` | The C═CC═C bonds in vegetable oils can be reduced by catalytic hydrog… | OpenStax |
| `lipideos/definicoes/hidrogenacao/3` | The food industry artificially hydrogenates oils to make them semi-so… | OpenStax |
| `lipideos/definicoes/saponificacao/0` | Saponification (Section 21.6, Section 27.2): An old term for the base… | OpenStax |
| `lipideos/definicoes/saponificacao/2` | Chemically, soap is a mixture of the sodium or potassium salts of the… | OpenStax |
| `lipideos/definicoes/saponificacao/3` | Hydrolysis of a fat or oil with aqueous NaOH yields glycerol and thre… | OpenStax |
| `lipideos/definicoes/fosfolipideo/0` | Phospholipids (Section 27.3): Lipids that contain a phosphate residue… | OpenStax |
| `lipideos/definicoes/fosfolipideo/2` | Just as waxes, fats, and oils are esters of carboxylic acids, phospho… | OpenStax |
| `lipideos/definicoes/fosfolipideo/3` | Figure 3.19 A phospholipid is a molecule with two fatty acids and a m… | OpenStax |
| `lipideos/definicoes/fosfolipideo/4` | Lipid bilayer (Section 27.3): The ordered lipid structure that forms … | OpenStax |
| `lipideos/definicoes/sabao/1` | Chemically, soap is a mixture of the sodium or potassium salts of the… | OpenStax |
| `lipideos/definicoes/sabao/2` | Soaps act as cleansers because the two ends of a soap molecule are so… | OpenStax |
| `lipideos/definicoes/sabao_agua_dura/0` | In hard water, which contains metal ions, soluble sodium carboxylates… | OpenStax |
| `lipideos/definicoes/detergente/1` | Chemists have circumvented this problem by synthesizing a class of sy… | OpenStax |
| `lipideos/definicoes/micela/0` | Micelles (Section 27.2): Spherical clusters of soaplike molecules tha… | OpenStax |
| `lipideos/definicoes/micela/2` | These spherical clusters, called micelles, are shown schematically in… | OpenStax |
| `lipideos/definicoes/cera/0` | Waxes (Section 27.1): A mixture of esters of long-chain carboxylic ac… | OpenStax |
| `aminoacidos/aminoacidos/glicina/massa_molar/2` | 75 | OpenStax |
| `aminoacidos/aminoacidos/glicina/nome_ingles/0` | Glycine | OpenStax |
| `aminoacidos/aminoacidos/glicina/abreviacao_3_letras/0` | Gly | OpenStax |
| `aminoacidos/aminoacidos/glicina/abreviacao_1_letra/0` | G | OpenStax |
| `aminoacidos/aminoacidos/glicina/pKa_carboxila/0` | 2.34 | OpenStax |
| `aminoacidos/aminoacidos/glicina/pKa_amonio/0` | 9.60 | OpenStax |
| `aminoacidos/aminoacidos/glicina/pKa_cadeia_lateral/0` | — | OpenStax |
| `aminoacidos/aminoacidos/glicina/pI/0` | 5.97 | OpenStax |
| `aminoacidos/aminoacidos/glicina/classe_cadeia_lateral/0` | Neutral Amino Acids | OpenStax |
| `aminoacidos/aminoacidos/alanina/massa_molar/2` | 89 | OpenStax |
| `aminoacidos/aminoacidos/alanina/nome_ingles/0` | Alanine | OpenStax |
| `aminoacidos/aminoacidos/alanina/abreviacao_3_letras/0` | Ala | OpenStax |
| `aminoacidos/aminoacidos/alanina/abreviacao_1_letra/0` | A | OpenStax |
| `aminoacidos/aminoacidos/alanina/pKa_carboxila/0` | 2.34 | OpenStax |
| `aminoacidos/aminoacidos/alanina/pKa_amonio/0` | 9.69 | OpenStax |
| `aminoacidos/aminoacidos/alanina/pKa_cadeia_lateral/0` | — | OpenStax |
| `aminoacidos/aminoacidos/alanina/pI/0` | 6.01 | OpenStax |
| `aminoacidos/aminoacidos/alanina/classe_cadeia_lateral/0` | Neutral Amino Acids | OpenStax |
| `aminoacidos/aminoacidos/valina/massa_molar/2` | 117 | OpenStax |
| `aminoacidos/aminoacidos/valina/nome_ingles/0` | Valine | OpenStax |
| `aminoacidos/aminoacidos/valina/abreviacao_3_letras/0` | Val | OpenStax |
| `aminoacidos/aminoacidos/valina/abreviacao_1_letra/0` | V | OpenStax |
| `aminoacidos/aminoacidos/valina/pKa_carboxila/0` | 2.32 | OpenStax |
| `aminoacidos/aminoacidos/valina/pKa_amonio/0` | 9.62 | OpenStax |
| `aminoacidos/aminoacidos/valina/pKa_cadeia_lateral/0` | — | OpenStax |
| `aminoacidos/aminoacidos/valina/pI/0` | 5.96 | OpenStax |
| `aminoacidos/aminoacidos/valina/classe_cadeia_lateral/0` | Neutral Amino Acids | OpenStax |
| `aminoacidos/aminoacidos/leucina/massa_molar/2` | 131 | OpenStax |
| `aminoacidos/aminoacidos/leucina/nome_ingles/0` | Leucine | OpenStax |
| `aminoacidos/aminoacidos/leucina/abreviacao_3_letras/0` | Leu | OpenStax |
| `aminoacidos/aminoacidos/leucina/abreviacao_1_letra/0` | L | OpenStax |
| `aminoacidos/aminoacidos/leucina/pKa_carboxila/0` | 2.36 | OpenStax |
| `aminoacidos/aminoacidos/leucina/pKa_amonio/0` | 9.60 | OpenStax |
| `aminoacidos/aminoacidos/leucina/pKa_cadeia_lateral/0` | — | OpenStax |
| `aminoacidos/aminoacidos/leucina/pI/0` | 5.98 | OpenStax |
| `aminoacidos/aminoacidos/leucina/classe_cadeia_lateral/0` | Neutral Amino Acids | OpenStax |
| `aminoacidos/aminoacidos/isoleucina/massa_molar/2` | 131 | OpenStax |
| `aminoacidos/aminoacidos/isoleucina/nome_ingles/0` | Isoleucine | OpenStax |
| `aminoacidos/aminoacidos/isoleucina/abreviacao_3_letras/0` | Ile | OpenStax |
| `aminoacidos/aminoacidos/isoleucina/abreviacao_1_letra/0` | I | OpenStax |
| `aminoacidos/aminoacidos/isoleucina/pKa_carboxila/0` | 2.36 | OpenStax |
| `aminoacidos/aminoacidos/isoleucina/pKa_amonio/0` | 9.60 | OpenStax |
| `aminoacidos/aminoacidos/isoleucina/pKa_cadeia_lateral/0` | — | OpenStax |
| `aminoacidos/aminoacidos/isoleucina/pI/0` | 6.02 | OpenStax |
| `aminoacidos/aminoacidos/isoleucina/classe_cadeia_lateral/0` | Neutral Amino Acids | OpenStax |
| `aminoacidos/aminoacidos/prolina/massa_molar/2` | 115 | OpenStax |
| `aminoacidos/aminoacidos/prolina/nome_ingles/0` | Proline | OpenStax |
| `aminoacidos/aminoacidos/prolina/abreviacao_3_letras/0` | Pro | OpenStax |
| `aminoacidos/aminoacidos/prolina/abreviacao_1_letra/0` | P | OpenStax |
| `aminoacidos/aminoacidos/prolina/pKa_carboxila/0` | 1.99 | OpenStax |
| `aminoacidos/aminoacidos/prolina/pKa_amonio/0` | 10.60 | OpenStax |
| `aminoacidos/aminoacidos/prolina/pKa_cadeia_lateral/0` | — | OpenStax |
| `aminoacidos/aminoacidos/prolina/pI/0` | 6.30 | OpenStax |
| `aminoacidos/aminoacidos/prolina/classe_cadeia_lateral/0` | Neutral Amino Acids | OpenStax |
| `aminoacidos/aminoacidos/fenilalanina/massa_molar/2` | 165 | OpenStax |
| `aminoacidos/aminoacidos/fenilalanina/nome_ingles/0` | Phenylalanine | OpenStax |
| `aminoacidos/aminoacidos/fenilalanina/abreviacao_3_letras/0` | Phe | OpenStax |
| `aminoacidos/aminoacidos/fenilalanina/abreviacao_1_letra/0` | F | OpenStax |
| `aminoacidos/aminoacidos/fenilalanina/pKa_carboxila/0` | 1.83 | OpenStax |
| `aminoacidos/aminoacidos/fenilalanina/pKa_amonio/0` | 9.13 | OpenStax |
| `aminoacidos/aminoacidos/fenilalanina/pKa_cadeia_lateral/0` | — | OpenStax |
| `aminoacidos/aminoacidos/fenilalanina/pI/0` | 5.48 | OpenStax |
| `aminoacidos/aminoacidos/fenilalanina/classe_cadeia_lateral/0` | Neutral Amino Acids | OpenStax |
| `aminoacidos/aminoacidos/triptofano/massa_molar/2` | 204 | OpenStax |
| `aminoacidos/aminoacidos/triptofano/nome_ingles/0` | Tryptophan | OpenStax |
| `aminoacidos/aminoacidos/triptofano/abreviacao_3_letras/0` | Trp | OpenStax |
| `aminoacidos/aminoacidos/triptofano/abreviacao_1_letra/0` | W | OpenStax |
| `aminoacidos/aminoacidos/triptofano/pKa_carboxila/0` | 2.83 | OpenStax |
| `aminoacidos/aminoacidos/triptofano/pKa_amonio/0` | 9.39 | OpenStax |
| `aminoacidos/aminoacidos/triptofano/pKa_cadeia_lateral/0` | — | OpenStax |
| `aminoacidos/aminoacidos/triptofano/pI/0` | 5.89 | OpenStax |
| `aminoacidos/aminoacidos/triptofano/classe_cadeia_lateral/0` | Neutral Amino Acids | OpenStax |
| `aminoacidos/aminoacidos/metionina/massa_molar/2` | 149 | OpenStax |
| `aminoacidos/aminoacidos/metionina/nome_ingles/0` | Methionine | OpenStax |
| `aminoacidos/aminoacidos/metionina/abreviacao_3_letras/0` | Met | OpenStax |
| `aminoacidos/aminoacidos/metionina/abreviacao_1_letra/0` | M | OpenStax |
| `aminoacidos/aminoacidos/metionina/pKa_carboxila/0` | 2.28 | OpenStax |
| `aminoacidos/aminoacidos/metionina/pKa_amonio/0` | 9.21 | OpenStax |
| `aminoacidos/aminoacidos/metionina/pKa_cadeia_lateral/0` | — | OpenStax |
| `aminoacidos/aminoacidos/metionina/pI/0` | 5.74 | OpenStax |
| `aminoacidos/aminoacidos/metionina/classe_cadeia_lateral/0` | Neutral Amino Acids | OpenStax |
| `aminoacidos/aminoacidos/serina/massa_molar/2` | 105 | OpenStax |
| `aminoacidos/aminoacidos/serina/nome_ingles/0` | Serine | OpenStax |
| `aminoacidos/aminoacidos/serina/abreviacao_3_letras/0` | Ser | OpenStax |
| `aminoacidos/aminoacidos/serina/abreviacao_1_letra/0` | S | OpenStax |
| `aminoacidos/aminoacidos/serina/pKa_carboxila/0` | 2.21 | OpenStax |
| `aminoacidos/aminoacidos/serina/pKa_amonio/0` | 9.15 | OpenStax |
| `aminoacidos/aminoacidos/serina/pKa_cadeia_lateral/0` | — | OpenStax |
| `aminoacidos/aminoacidos/serina/pI/0` | 5.68 | OpenStax |
| `aminoacidos/aminoacidos/serina/classe_cadeia_lateral/0` | Neutral Amino Acids | OpenStax |
| `aminoacidos/aminoacidos/treonina/massa_molar/2` | 119 | OpenStax |
| `aminoacidos/aminoacidos/treonina/nome_ingles/0` | Threonine | OpenStax |
| `aminoacidos/aminoacidos/treonina/abreviacao_3_letras/0` | Thr | OpenStax |
| `aminoacidos/aminoacidos/treonina/abreviacao_1_letra/0` | T | OpenStax |
| `aminoacidos/aminoacidos/treonina/pKa_carboxila/0` | 2.09 | OpenStax |
| `aminoacidos/aminoacidos/treonina/pKa_amonio/0` | 9.10 | OpenStax |
| `aminoacidos/aminoacidos/treonina/pKa_cadeia_lateral/0` | — | OpenStax |
| `aminoacidos/aminoacidos/treonina/pI/0` | 5.60 | OpenStax |
| `aminoacidos/aminoacidos/treonina/classe_cadeia_lateral/0` | Neutral Amino Acids | OpenStax |
| `aminoacidos/aminoacidos/cisteina/massa_molar/2` | 121 | OpenStax |
| `aminoacidos/aminoacidos/cisteina/nome_ingles/0` | Cysteine | OpenStax |
| `aminoacidos/aminoacidos/cisteina/abreviacao_3_letras/0` | Cys | OpenStax |
| `aminoacidos/aminoacidos/cisteina/abreviacao_1_letra/0` | C | OpenStax |
| `aminoacidos/aminoacidos/cisteina/pKa_carboxila/0` | 1.96 | OpenStax |
| `aminoacidos/aminoacidos/cisteina/pKa_amonio/0` | 10.28 | OpenStax |
| `aminoacidos/aminoacidos/cisteina/pKa_cadeia_lateral/0` | 8.18 | OpenStax |
| `aminoacidos/aminoacidos/cisteina/pI/0` | 5.07 | OpenStax |
| `aminoacidos/aminoacidos/cisteina/classe_cadeia_lateral/0` | Neutral Amino Acids | OpenStax |
| `aminoacidos/aminoacidos/tirosina/massa_molar/2` | 181 | OpenStax |
| `aminoacidos/aminoacidos/tirosina/nome_ingles/0` | Tyrosine | OpenStax |
| `aminoacidos/aminoacidos/tirosina/abreviacao_3_letras/0` | Tyr | OpenStax |
| `aminoacidos/aminoacidos/tirosina/abreviacao_1_letra/0` | Y | OpenStax |
| `aminoacidos/aminoacidos/tirosina/pKa_carboxila/0` | 2.20 | OpenStax |
| `aminoacidos/aminoacidos/tirosina/pKa_amonio/0` | 9.11 | OpenStax |
| `aminoacidos/aminoacidos/tirosina/pKa_cadeia_lateral/0` | 10.07 | OpenStax |
| `aminoacidos/aminoacidos/tirosina/pI/0` | 5.66 | OpenStax |
| `aminoacidos/aminoacidos/tirosina/classe_cadeia_lateral/0` | Neutral Amino Acids | OpenStax |
| `aminoacidos/aminoacidos/asparagina/massa_molar/2` | 132 | OpenStax |
| `aminoacidos/aminoacidos/asparagina/nome_ingles/0` | Asparagine | OpenStax |
| `aminoacidos/aminoacidos/asparagina/abreviacao_3_letras/0` | Asn | OpenStax |
| `aminoacidos/aminoacidos/asparagina/abreviacao_1_letra/0` | N | OpenStax |
| `aminoacidos/aminoacidos/asparagina/pKa_carboxila/0` | 2.02 | OpenStax |
| `aminoacidos/aminoacidos/asparagina/pKa_amonio/0` | 8.80 | OpenStax |
| `aminoacidos/aminoacidos/asparagina/pKa_cadeia_lateral/0` | — | OpenStax |
| `aminoacidos/aminoacidos/asparagina/pI/0` | 5.41 | OpenStax |
| `aminoacidos/aminoacidos/asparagina/classe_cadeia_lateral/0` | Neutral Amino Acids | OpenStax |
| `aminoacidos/aminoacidos/glutamina/massa_molar/2` | 146 | OpenStax |
| `aminoacidos/aminoacidos/glutamina/nome_ingles/0` | Glutamine | OpenStax |
| `aminoacidos/aminoacidos/glutamina/abreviacao_3_letras/0` | Gln | OpenStax |
| `aminoacidos/aminoacidos/glutamina/abreviacao_1_letra/0` | Q | OpenStax |
| `aminoacidos/aminoacidos/glutamina/pKa_carboxila/0` | 2.17 | OpenStax |
| `aminoacidos/aminoacidos/glutamina/pKa_amonio/0` | 9.13 | OpenStax |
| `aminoacidos/aminoacidos/glutamina/pKa_cadeia_lateral/0` | — | OpenStax |
| `aminoacidos/aminoacidos/glutamina/pI/0` | 5.65 | OpenStax |
| `aminoacidos/aminoacidos/glutamina/classe_cadeia_lateral/0` | Neutral Amino Acids | OpenStax |
| `aminoacidos/aminoacidos/acido_aspartico/massa_molar/2` | 133 | OpenStax |
| `aminoacidos/aminoacidos/acido_aspartico/nome_ingles/0` | Aspartic acid | OpenStax |
| `aminoacidos/aminoacidos/acido_aspartico/abreviacao_3_letras/0` | Asp | OpenStax |
| `aminoacidos/aminoacidos/acido_aspartico/abreviacao_1_letra/0` | D | OpenStax |
| `aminoacidos/aminoacidos/acido_aspartico/pKa_carboxila/0` | 1.88 | OpenStax |
| `aminoacidos/aminoacidos/acido_aspartico/pKa_amonio/0` | 9.60 | OpenStax |
| `aminoacidos/aminoacidos/acido_aspartico/pKa_cadeia_lateral/0` | 3.65 | OpenStax |
| `aminoacidos/aminoacidos/acido_aspartico/pI/0` | 2.77 | OpenStax |
| `aminoacidos/aminoacidos/acido_aspartico/classe_cadeia_lateral/0` | Acidic Amino Acids | OpenStax |
| `aminoacidos/aminoacidos/acido_glutamico/massa_molar/2` | 147 | OpenStax |
| `aminoacidos/aminoacidos/acido_glutamico/nome_ingles/0` | Glutamic acid | OpenStax |
| `aminoacidos/aminoacidos/acido_glutamico/abreviacao_3_letras/0` | Glu | OpenStax |
| `aminoacidos/aminoacidos/acido_glutamico/abreviacao_1_letra/0` | E | OpenStax |
| `aminoacidos/aminoacidos/acido_glutamico/pKa_carboxila/0` | 2.19 | OpenStax |
| `aminoacidos/aminoacidos/acido_glutamico/pKa_amonio/0` | 9.67 | OpenStax |
| `aminoacidos/aminoacidos/acido_glutamico/pKa_cadeia_lateral/0` | 4.25 | OpenStax |
| `aminoacidos/aminoacidos/acido_glutamico/pI/0` | 3.22 | OpenStax |
| `aminoacidos/aminoacidos/acido_glutamico/classe_cadeia_lateral/0` | Acidic Amino Acids | OpenStax |
| `aminoacidos/aminoacidos/lisina/massa_molar/2` | 146 | OpenStax |
| `aminoacidos/aminoacidos/lisina/nome_ingles/0` | Lysine | OpenStax |
| `aminoacidos/aminoacidos/lisina/abreviacao_3_letras/0` | Lys | OpenStax |
| `aminoacidos/aminoacidos/lisina/abreviacao_1_letra/0` | K | OpenStax |
| `aminoacidos/aminoacidos/lisina/pKa_carboxila/0` | 2.18 | OpenStax |
| `aminoacidos/aminoacidos/lisina/pKa_amonio/0` | 8.95 | OpenStax |
| `aminoacidos/aminoacidos/lisina/pKa_cadeia_lateral/0` | 10.53 | OpenStax |
| `aminoacidos/aminoacidos/lisina/pI/0` | 9.74 | OpenStax |
| `aminoacidos/aminoacidos/lisina/classe_cadeia_lateral/0` | Basic Amino Acids | OpenStax |
| `aminoacidos/aminoacidos/arginina/massa_molar/2` | 174 | OpenStax |
| `aminoacidos/aminoacidos/arginina/nome_ingles/0` | Arginine | OpenStax |
| `aminoacidos/aminoacidos/arginina/abreviacao_3_letras/0` | Arg | OpenStax |
| `aminoacidos/aminoacidos/arginina/abreviacao_1_letra/0` | R | OpenStax |
| `aminoacidos/aminoacidos/arginina/pKa_carboxila/0` | 2.17 | OpenStax |
| `aminoacidos/aminoacidos/arginina/pKa_amonio/0` | 9.04 | OpenStax |
| `aminoacidos/aminoacidos/arginina/pKa_cadeia_lateral/0` | 12.48 | OpenStax |
| `aminoacidos/aminoacidos/arginina/pI/0` | 10.76 | OpenStax |
| `aminoacidos/aminoacidos/arginina/classe_cadeia_lateral/0` | Basic Amino Acids | OpenStax |
| `aminoacidos/aminoacidos/histidina/massa_molar/2` | 155 | OpenStax |
| `aminoacidos/aminoacidos/histidina/nome_ingles/0` | Histidine | OpenStax |
| `aminoacidos/aminoacidos/histidina/abreviacao_3_letras/0` | His | OpenStax |
| `aminoacidos/aminoacidos/histidina/abreviacao_1_letra/0` | H | OpenStax |
| `aminoacidos/aminoacidos/histidina/pKa_carboxila/0` | 1.82 | OpenStax |
| `aminoacidos/aminoacidos/histidina/pKa_amonio/0` | 9.17 | OpenStax |
| `aminoacidos/aminoacidos/histidina/pKa_cadeia_lateral/0` | 6.00 | OpenStax |
| `aminoacidos/aminoacidos/histidina/pI/0` | 7.59 | OpenStax |
| `aminoacidos/aminoacidos/histidina/classe_cadeia_lateral/0` | Basic Amino Acids | OpenStax |
| `aminoacidos/essenciais/lista/1` | Humans are able to biosynthesize only 11 of the 20 protein amino acid… | OpenStax |
| `aminoacidos/essenciais/lista/2` | The other 9, called essential amino acids, are biosynthesized only in… | OpenStax |
| `aminoacidos/essenciais/lista/4` | Nine of these are essential amino acids in humans because the human b… | OpenStax |
| `aminoacidos/essenciais/lista/5` | Essential amino acid (Section 26.1): One of nine amino acids that are… | OpenStax |
| `aminoacidos/essenciais/tirosina_e_arginina/0` | Tyrosine, for instance, is sometimes considered nonessential because … | OpenStax |
| `aminoacidos/essenciais/tirosina_e_arginina/1` | Arginine can be synthesized by humans, but much of the arginine we ne… | OpenStax |
| `aminoacidos/classificacao_os/0` | The 20 common amino acids can be further classified as neutral, acidi… | OpenStax |
| `aminoacidos/classificacao_os/1` | Fifteen of the twenty have neutral side chains, two (aspartic acid an… | OpenStax |
| `aminoacidos/classificacao_os/2` | We saw in Section 20.3 and Section 24.5 that a carboxyl group is depr… | OpenStax |
| `aminoacidos/definicoes/aminoacido/0` | All are α-amino acids, meaning that the amino group in each is a subs… | OpenStax |
| `aminoacidos/definicoes/aminoacido/1` | Amino acids are the monomers that comprise proteins. | OpenStax |
| `aminoacidos/definicoes/ligacao_peptidica/0` | Peptide bond (Section 26.4): An amide bond in a peptide chain. | OpenStax |
| `aminoacidos/definicoes/ligacao_peptidica/1` | Peptides (Chapter 26 Introduction): A type of short amino acid polyme… | OpenStax |
| `aminoacidos/definicoes/ligacao_peptidica/3` | Proteins and peptides are amino acid polymers in which the individual… | OpenStax |
| `aminoacidos/definicoes/ligacao_peptidica/4` | A covalent bond, or peptide bond, attaches to each amino acid, which … | OpenStax |
| `aminoacidos/definicoes/zwitterion/0` | Zwitterion (Section 26.1): A neutral dipolar molecule in which the po… | OpenStax |
| `aminoacidos/definicoes/zwitterion/2` | Thus, amino acids exist in aqueous solution primarily in the form of … | OpenStax |
| `aminoacidos/definicoes/ponto_isoeletrico/0` | Isoelectric point (pI) (Section 26.2): The pH at which the number of … | OpenStax |
| `aminoacidos/definicoes/ponto_isoeletrico/2` | This pH is called the amino acid’s isoelectric point (pI) and has a v… | OpenStax |
| `aminoacidos/definicoes/ponto_isoeletrico/3` | More specifically, the pI of any amino acid is the average of the two… | OpenStax |
| `aminoacidos/definicoes/estrutura_primaria/0` | Primary structure (Section 26.9): The amino acid sequence in a protei… | OpenStax |
| `aminoacidos/definicoes/estrutura_primaria/1` | The primary structure of a protein is simply the amino acid sequence. | OpenStax |
| `aminoacidos/definicoes/estrutura_primaria/2` | Amino acids' unique sequence in a polypeptide chain is its primary st… | OpenStax |
| `aminoacidos/definicoes/estrutura_secundaria/0` | Secondary structure (Section 26.9): The level of protein substructure… | OpenStax |
| `aminoacidos/definicoes/estrutura_secundaria/1` | The secondary structure of a protein describes how segments of the pe… | OpenStax |
| `aminoacidos/definicoes/estrutura_secundaria/2` | The local folding of the polypeptide in some regions gives rise to th… | OpenStax |
| `aminoacidos/definicoes/alfa_helice/0` | An α helix is a right-handed coil of the protein backbone, much like … | OpenStax |
| `aminoacidos/definicoes/alfa_helice/3` | Figure 3.28 The α-helix and β-pleated sheet are secondary protein str… | OpenStax |
| `aminoacidos/definicoes/folha_beta/0` | β-Pleated sheet (Section 26.9): A type of secondary structure of a pr… | OpenStax |
| `aminoacidos/definicoes/folha_beta/1` | The most common secondary structures are the α helix and the β-pleate… | OpenStax |
| `aminoacidos/definicoes/folha_beta/3` | The most common are the α-helix and β-pleated sheet structures (Figur… | OpenStax |
| `aminoacidos/definicoes/estrutura_terciaria/0` | Tertiary structure (Section 26.9): The level of protein structure tha… | OpenStax |
| `aminoacidos/definicoes/estrutura_terciaria/1` | The tertiary structure describes how the entire protein molecule coil… | OpenStax |
| `aminoacidos/definicoes/estrutura_terciaria/2` | The polypeptide's unique three-dimensional structure is its tertiary … | OpenStax |
| `aminoacidos/definicoes/estrutura_quaternaria/0` | Quaternary structure (Section 26.9): The highest level of protein str… | OpenStax |
| `aminoacidos/definicoes/estrutura_quaternaria/1` | The quaternary structure describes how different protein molecules co… | OpenStax |
| `aminoacidos/definicoes/desnaturacao/0` | Denatured (Section 26.9): The physical changes that occur in a protei… | OpenStax |
| `aminoacidos/definicoes/desnaturacao/1` | Because the tertiary structure of a globular protein is delicately ma… | OpenStax |
| `aminoacidos/definicoes/desnaturacao/3` | Changes in temperature, pH, and exposure to chemicals may lead to per… | OpenStax |
| `aminoacidos/definicoes/proteina/0` | Proteins (Chapter 26 Introduction): Large peptides containing 50 or m… | OpenStax |
| `aminoacidos/definicoes/enzima/0` | Enzyme (Section 6.11, Section 26.10): A biological catalyst. Enzymes … | OpenStax |
| `aminoacidos/definicoes/enzima/2` | An enzyme is a substance—usually a large protein—that acts as a catal… | OpenStax |
| `aminoacidos/definicoes/sitio_ativo/0` | Active site (Section 6.11, Section 26.11): The pocket in an enzyme wh… | OpenStax |
| `aminoacidos/definicoes/sitio_ativo/2` | The location within the enzyme where the substrate binds is the enzym… | OpenStax |
| `aminoacidos/definicoes/chave_fechadura/1` | For many years, scientists thought that enzyme-substrate binding took… | OpenStax |
| `aminoacidos/definicoes/encaixe_induzido/1` | However, current research supports a more refined view scientists cal… | OpenStax |
| `aminoacidos/definicoes/inibicao_competitiva/2` | When this happens, the enzyme is inhibited through competitive inhibi… | OpenStax |
| `aminoacidos/definicoes/cofator_coenzima/0` | Cofactor (Section 26.10): A small nonprotein part of an enzyme that i… | OpenStax |
| `aminoacidos/definicoes/cofator_coenzima/1` | Coenzyme (Section 26.10): A small organic molecule that acts as a cof… | OpenStax |
| `acidos_nucleicos/purinas_e_pirimidinas/0` | Thus, the prefix 2′-deoxy indicates that oxygen is missing from C2′ o… | OpenStax |
| `acidos_nucleicos/purinas_e_pirimidinas/1` | We can divide bases into two categories: purines and pyrimidines. | OpenStax |
| `acidos_nucleicos/pares_de_bases/ligacoes_de_hidrogenio/3` | The base pairs are stabilized by hydrogen bonds: adenine and thymine … | OpenStax |
| `acidos_nucleicos/pares_de_bases/ligacoes_de_hidrogenio/4` | Adenine forms hydrogen bonds (or base pairs) with thymine, and guanin… | OpenStax |
| `acidos_nucleicos/pares_de_bases/definicao/1` | The two strands are complementary rather than identical and are held … | OpenStax |
| `acidos_nucleicos/pares_de_bases/definicao/2` | This is the base complementary rule. | OpenStax |
| `acidos_nucleicos/pares_de_bases/chargaff/2` | Base pairing takes place between a purine and pyrimidine on opposite … | OpenStax |
| `acidos_nucleicos/definicoes/acido_nucleico/1` | Deoxyribonucleic acid (DNA) (Chapter 28 Introduction): The biopolymer… | OpenStax |
| `acidos_nucleicos/definicoes/acido_nucleico/2` | Ribonucleic acid (RNA) (Chapter 28 Introduction): The biopolymer foun… | OpenStax |
| `acidos_nucleicos/definicoes/nucleotideo/0` | Nucleotides (Section 28.1): Nucleic acid constituents consisting of a… | OpenStax |
| `acidos_nucleicos/definicoes/nucleotideo/1` | Nucleoside (Section 28.1): A nucleic acid constituent consisting of a… | OpenStax |
| `acidos_nucleicos/definicoes/nucleotideo/4` | Each nucleotide is composed of a nucleoside bonded to a phosphate gro… | OpenStax |
| `acidos_nucleicos/definicoes/ligacao_fosfodiester/2` | Nucleotides are linked together in DNA and RNA by phosphodiester bond… | OpenStax |
| `acidos_nucleicos/definicoes/ligacao_fosfodiester/3` | The phosphate residue attaches to the hydroxyl group of the 5′ carbon… | OpenStax |
| `acidos_nucleicos/definicoes/DNA_x_RNA/0` | Adenine, guanine, and cytosine also occur in RNA, but thymine is repl… | OpenStax |
| `acidos_nucleicos/definicoes/DNA_x_RNA/1` | The sugar component in RNA is ribose, and the sugar in DNA is 2′-deox… | OpenStax |
| `acidos_nucleicos/definicoes/DNA_x_RNA/2` | Scientists classify cytosine, thymine, and uracil as pyrimidines whic… | OpenStax |
| `acidos_nucleicos/definicoes/DNA_x_RNA/3` | Two types of pentose are in nucleotides, deoxyribose (found in DNA) a… | OpenStax |
| `acidos_nucleicos/definicoes/DNA_x_RNA/6` | RNA is usually single-stranded and is comprised of ribonucleotides th… | OpenStax |
| `acidos_nucleicos/definicoes/dupla_helice/0` | Double helix (Section 28.2): The structure of DNA in which two polynu… | OpenStax |
| `acidos_nucleicos/definicoes/dupla_helice/1` | In 1953, Rosalind Franklin, Maurice Wilkins, James Watson, and Franci… | OpenStax |
| `acidos_nucleicos/definicoes/dupla_helice/2` | Figure 14.6 The X-ray diffraction pattern of DNA, which helped to elu… | OpenStax |
| `acidos_nucleicos/definicoes/dupla_helice_ano_autores/0` | In 1953, Rosalind Franklin, Maurice Wilkins, James Watson, and Franci… | OpenStax |
| `acidos_nucleicos/definicoes/dupla_helice_ano_autores/2` | Watson and Crick proposed that DNA is made up of two strands that are… | OpenStax |
| `acidos_nucleicos/definicoes/pares_por_volta/0` | The helix is 20 Å wide, there are 10 base pairs per turn, and each tu… | OpenStax |
| `acidos_nucleicos/definicoes/pares_por_volta/3` | Therefore, 10 base pairs are present per turn of the helix. | OpenStax |
| `acidos_nucleicos/definicoes/passo_e_distancia/0` | The helix is 20 Å wide, there are 10 base pairs per turn, and each tu… | OpenStax |
| `acidos_nucleicos/definicoes/passo_e_distancia/4` | Each base pair is separated from the next base pair by a distance of … | OpenStax |
| `acidos_nucleicos/definicoes/sulcos/0` | Notice in Figure 28.4 that the two strands of the double helix coil i… | OpenStax |
| `acidos_nucleicos/definicoes/codon/0` | Codon (Section 28.5): A three-base sequence on a messenger RNA chain … | OpenStax |
| `acidos_nucleicos/definicoes/codon/1` | Anticodon (Section 28.5): A sequence of three bases on tRNA that read… | OpenStax |
| `acidos_nucleicos/definicoes/codon/3` | Each “word,” or codon, along the mRNA chain consists of a sequence of… | OpenStax |
| `acidos_nucleicos/definicoes/codon/4` | Each amino acid is defined by a three-nucleotide sequence called the … | OpenStax |
| `acidos_nucleicos/definicoes/numero_de_codons/0` | Of the 43 = 64 possible triplets of the four bases in RNA, 61 code fo… | OpenStax |
| `acidos_nucleicos/definicoes/numero_de_codons/2` | In contrast, there are 64 possible nucleotide triplets (43), which is… | OpenStax |
| `acidos_nucleicos/definicoes/codons_de_parada/0` | Of the 43 = 64 possible triplets of the four bases in RNA, 61 code fo… | OpenStax |
| `acidos_nucleicos/definicoes/codons_de_parada/4` | These triplets are called nonsense codons, or stop codons. | OpenStax |
| `acidos_nucleicos/definicoes/codon_de_inicio/0` | Another codon, AUG, also has a special function. | OpenStax |
| `acidos_nucleicos/ATP/definicao/1` | The answer lies with an energy-supplying molecule scientists call ade… | OpenStax |
| `acidos_nucleicos/ATP/definicao/2` | The ultimate products of food catabolism are CO2 and H2O, with the en… | OpenStax |
| `acidos_nucleicos/ATP/energia_livre_de_hidrolise/1` | The calculated ∆G for the hydrolysis of one ATP mole into ADP and Pi … | OpenStax |
| `acidos_nucleicos/ATP/energia_livre_de_hidrolise/2` | (The standard free-energy change for a biological reaction is denoted… | OpenStax |
| `acidos_nucleicos/ATP/tres_partes/1` | Adenosine is a nucleoside consisting of the nitrogenous base adenine … | OpenStax |
| `biocombustiveis/fermentacao_alcoolica/3` | Another familiar fermentation process is alcohol fermentation (Figure… | OpenStax |
| `biocombustiveis/fermentacao_alcoolica/4` | Another familiar fermentation process is alcohol fermentation, which … | OpenStax |
| `biocombustiveis/combustiveis/etanol/calor_de_combustao/0` | −1366.8 | OpenStax |
| `biocombustiveis/combustiveis/metanol/calor_de_combustao/0` | −726.1 | OpenStax |
| `biocombustiveis/combustiveis/metano/calor_de_combustao/0` | −890.8 | OpenStax |
| `biocombustiveis/combustiveis/hidrogenio/calor_de_combustao/0` | −285.8 | OpenStax |
| `biocombustiveis/combustiveis/isooctano/calor_de_combustao/0` | –5465.5 | OpenStax |
| `biocombustiveis/calor_de_combustao_definicao/1` | Standard enthalpy of combustion (ΔHC°)(ΔHC°) is the enthalpy change w… | OpenStax |
| `ciclos_e_atmosfera/ar_seco/frase/1` | Earth’s atmosphere, which is roughly 100–125 km thick, consists of ro… | OpenStax |
| `ciclos_e_atmosfera/ar_seco/frase/2` | The atmosphere consists of 78% nitrogen by volume. | OpenStax |
| `ciclos_e_atmosfera/nitrogenio/ciclo/2` | The nitrogen that enters living systems by nitrogen fixation is event… | OpenStax |
| `ciclos_e_atmosfera/nitrogenio/ciclo/3` | This process occurs in three steps in terrestrial systems: ammonifica… | OpenStax |
| `ciclos_e_atmosfera/nitrogenio/fixacao/1` | Nitrogen enters the living world via free-living and symbiotic bacter… | OpenStax |
| `ciclos_e_atmosfera/nitrogenio/fixacao/2` | Nitrogen enters the living world through free-living and symbiotic ba… | OpenStax |
| `ciclos_e_atmosfera/nitrogenio/fixacao/4` | Rhizobium bacteria live symbiotically in the root nodules of legumes … | OpenStax |
| `ciclos_e_atmosfera/nitrogenio/nitrificacao/2` | Second, the ammonium is converted to nitrites (NO2−) by nitrifying ba… | OpenStax |
| `ciclos_e_atmosfera/nitrogenio/nitrificacao/3` | Subsequently, nitrites are converted to nitrates (NO3−) by similar or… | OpenStax |
| `ciclos_e_atmosfera/nitrogenio/nitrificacao/4` | This ammonia is then oxidized to nitrite (NO2−),(NO2−), then to nitra… | OpenStax |
| `ciclos_e_atmosfera/nitrogenio/desnitrificacao/2` | Third, the process of denitrification occurs, whereby bacteria, such … | OpenStax |
| `ciclos_e_atmosfera/nitrogenio/amonificacao/1` | First, the ammonification process converts nitrogenous waste from liv… | OpenStax |
| `ciclos_e_atmosfera/nitrogenio/haber_bosch/equacao/0` | N2(g)+3H2(g)⇌2NH3(g) | OpenStax |
| `ciclos_e_atmosfera/nitrogenio/haber_bosch/entalpia/1` | N2(g)+3H2(g)⇌2NH3(g)ΔH=−92.2kJN2(g)+3H2(g)⇌2NH3(g)ΔH=−92.2kJ | OpenStax |
| `ciclos_e_atmosfera/nitrogenio/haber_bosch/temperatura_e_pressao/2` | The equilibrium constant is relatively small (Kp on the order of 10−5… | OpenStax |
| `ciclos_e_atmosfera/nitrogenio/haber_bosch/temperatura_e_pressao/3` | To raise the yield of ammonia, the industrial process is designed to … | OpenStax |
| `ciclos_e_atmosfera/carbono/ciclo/1` | The carbon cycle is most easily studied as two interconnected sub-cyc… | OpenStax |
| `ciclos_e_atmosfera/carbono/ciclo/2` | The carbon cycle exemplifies the connection between organisms in vari… | OpenStax |
| `ciclos_e_atmosfera/carbono/fotossintese/2` | Figure 8.4 Photosynthesis uses solar energy, carbon dioxide, and wate… | OpenStax |
| `ciclos_e_atmosfera/carbono/respiracao/3` | Photosynthesis converts carbon dioxide gas to organic carbon, and res… | OpenStax |
| `ciclos_e_atmosfera/carbono/reservatorios/1` | Carbon is found in all organic macromolecules and is an important con… | OpenStax |
| `ciclos_e_atmosfera/fosforo/ciclo/1` | Phosphorus is an essential nutrient for living processes; it is a maj… | OpenStax |
| `ciclos_e_atmosfera/fosforo/ciclo/2` | Phosphorus occurs in nature as the phosphate ion (PO43−). | OpenStax |
| `ciclos_e_atmosfera/enxofre/ciclo/2` | Sulfur is an essential element for the macromolecules of living thing… | OpenStax |
| `ciclos_e_atmosfera/enxofre/ciclo/3` | As shown in Figure 46.21, sulfur cycles between the oceans, land, and… | OpenStax |
| `ciclos_e_atmosfera/enxofre/ciclo/4` | Sulfur is an essential element for the macromolecules of living organ… | OpenStax |
| `ciclos_e_atmosfera/agua/ciclo/2` | The water cycle is driven by the sun’s energy as it warms the oceans … | OpenStax |
| `ciclos_e_atmosfera/agua/ciclo/3` | When examining the stores of water on Earth, 97.5 percent of it is no… | OpenStax |
| `poluicao/chuva_acida/definicao/1` | Acid rain is rainwater that has a pH of less than 5, due to a variety… | OpenStax |
| `poluicao/chuva_acida/definicao/2` | Acid rain is caused by rainwater falling to the ground through mostly… | OpenStax |
| `poluicao/chuva_acida/pH_da_chuva_limpa/3` | Acid rain is rainwater that has a pH of less than 5, due to a variety… | OpenStax |
| `poluicao/chuva_acida/equacoes/5` | H2O(l)+CO2(g)⟶H2CO3(aq) | OpenStax |
| `poluicao/chuva_acida/equacoes/6` | H2O(l)+SO3(g)⟶H2SO4(aq) | OpenStax |
| `poluicao/chuva_acida/efeitos/1` | Acid rain also corrodes statuary and building facades that are made o… | OpenStax |
| `poluicao/efeito_estufa/definicao/1` | Greenhouse gases absorb and emit radiation and are an important facto… | OpenStax |
| `poluicao/efeito_estufa/gases/2` | The greenhouse gases that affect Earth include carbon dioxide, methan… | OpenStax |
| `poluicao/camada_de_ozonio/definicao/1` | The formation of ozone from oxygen is an endothermic reaction, in whi… | OpenStax |
| `poluicao/camada_de_ozonio/formacao_do_ozonio/3` | O3⟶O2+OO+O3⟶2O2 | OpenStax |
| `poluicao/camada_de_ozonio/CFCs/2` | It has been clearly demonstrated that chlorofluorocarbons, CFCs (know… | OpenStax |
| `poluicao/camada_de_ozonio/CFCs/3` | In 1974, Molina and Rowland published a paper in the journal Nature d… | OpenStax |
| `poluicao/camada_de_ozonio/radical_cloro/2` | Molina and Rowland demonstrated that chlorine atoms from human-made c… | OpenStax |
| `poluicao/camada_de_ozonio/ciclo_catalitico/4` | Cl+O3⟶ClO+O2ClO+O⟶Cl+O2overall Reaction:O3+O⟶2O2 | OpenStax |
| `poluicao/camada_de_ozonio/protocolo_de_montreal/3` | The work of Molina and Rowland was instrumental in the adoption of th… | OpenStax |
| `poluicao/camada_de_ozonio/nobel_1995/1` | The 1995 Nobel Prize in Chemistry was shared by Paul J. | OpenStax |
| `poluicao/monoxido_de_carbono/afinidade_hemoglobina/2` | In humans, oxygen passes from the lungs into the blood, where it comb… | OpenStax |
| `poluicao/eutrofizacao/definicao/1` | A major effect from fertilizer runoff is saltwater and freshwater eut… | OpenStax |
| `poluicao/eutrofizacao/nutrientes/1` | This process is responsible for dead zones in lakes and at the mouths… | OpenStax |
| `poluicao/oxigenio_dissolvido/solubilidade_O2/4` | Application of Henry’s Law At 20 °C, the concentration of dissolved o… | OpenStax |
| `poluicao/oxigenio_dissolvido/efeito_da_temperatura/1` | This inverse relation between temperature and dissolved gas concentra… | OpenStax |
| `poluicao/oxigenio_dissolvido/lei_de_henry/0` | This is a mathematical statement of Henry’s law: The quantity of an i… | OpenStax |
| `poluicao/biomagnificacao/1` | Biomagnification is the increasing concentration of persistent, toxic… | OpenStax |
| `poluicao/biomagnificacao/2` | Many substances have been shown to bioaccumulate, including the pesti… | OpenStax |
| `quimica_verde/detergente_biodegradavel/5` | Chemists have circumvented this problem by synthesizing a class of sy… | OpenStax |
| `tratamento_de_agua/dureza/sabao/1` | In hard water, which contains metal ions, soluble sodium carboxylates… | OpenStax |

## Módulo J: Analítica e coordenação (`tools/quimica/dadosJ.json`)

Entradas: OpenStax 358.

### Páginas usadas

| Origem | Fonte (como está no arquivo de dados) | Entradas |
|---|---|---|
| OpenStax | [OpenStax Chemistry 2e: 19-2-coordination-chemistry-of-transition-metals](<https://openstax.org/books/chemistry-2e/pages/19-2-coordination-chemistry-of-transition-metals>) | 118 |
| OpenStax | [OpenStax Chemistry 2e: 19-3-spectroscopic-and-magnetic-properties-of-coordination-compoun…](<https://openstax.org/books/chemistry-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds>) | 51 |
| OpenStax | [OpenStax Chemistry 2e: 4-5-quantitative-chemical-analysis](<https://openstax.org/books/chemistry-2e/pages/4-5-quantitative-chemical-analysis>) | 32 |
| OpenStax | [OpenStax Chemistry 2e: 19-key-terms](<https://openstax.org/books/chemistry-2e/pages/19-key-terms>) | 28 |
| OpenStax | [OpenStax Chemistry 2e: j-solubility-products](<https://openstax.org/books/chemistry-2e/pages/j-solubility-products>) | 25 |
| OpenStax | [OpenStax Chemistry 2e: k-formation-constants-for-complex-ions](<https://openstax.org/books/chemistry-2e/pages/k-formation-constants-for-complex-ions>) | 24 |
| OpenStax | [OpenStax Chemistry 2e: 4-2-classifying-chemical-reactions](<https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions>) | 20 |
| OpenStax | [OpenStax Chemistry 2e: 4-key-terms](<https://openstax.org/books/chemistry-2e/pages/4-key-terms>) | 16 |
| OpenStax | [OpenStax Chemistry 2e: h-ionization-constants-of-weak-acids](<https://openstax.org/books/chemistry-2e/pages/h-ionization-constants-of-weak-acids>) | 13 |
| OpenStax | [OpenStax Chemistry 2e: 15-key-terms](<https://openstax.org/books/chemistry-2e/pages/15-key-terms>) | 10 |
| OpenStax | [OpenStax Chemistry 2e: 14-7-acid-base-titrations](<https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations>) | 7 |
| OpenStax | [OpenStax Chemistry 2e: l-standard-electrode-half-cell-potentials](<https://openstax.org/books/chemistry-2e/pages/l-standard-electrode-half-cell-potentials>) | 6 |
| OpenStax | [OpenStax Chemistry 2e: 14-key-terms](<https://openstax.org/books/chemistry-2e/pages/14-key-terms>) | 2 |
| OpenStax | [OpenStax Chemistry 2e: 15-1-precipitation-and-dissolution](<https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution>) | 2 |
| OpenStax | [OpenStax Chemistry 2e: 15-2-lewis-acids-and-bases](<https://openstax.org/books/chemistry-2e/pages/15-2-lewis-acids-and-bases>) | 2 |
| OpenStax | [OpenStax Chemistry 2e: i-ionization-constants-of-weak-bases](<https://openstax.org/books/chemistry-2e/pages/i-ionization-constants-of-weak-bases>) | 2 |

### Entradas

| Chave no arquivo | Valor | Origem |
|---|---|---|
| `solubilidade/definicoes/0` | The extent to which a substance may be dissolved in water, or any sol… | OpenStax |
| `solubilidade/definicoes/1` | Substances with relatively large solubilities are said to be soluble. | OpenStax |
| `solubilidade/definicoes/2` | Substances with relatively low solubilities are said to be insoluble,… | OpenStax |
| `solubilidade/definicoes/3` | A precipitation reaction is one in which dissolved substances react t… | OpenStax |
| `solubilidade/definicoes/4` | A substance will precipitate when solution conditions are such that i… | OpenStax |
| `solubilidade/definicoes/5` | insoluble of relatively low solubility; dissolving only to a slight e… | OpenStax |
| `solubilidade/definicoes/6` | soluble of relatively high solubility; dissolving to a relatively lar… | OpenStax |
| `solubilidade/definicoes/7` | precipitate insoluble product that forms from reaction of soluble rea… | OpenStax |
| `solubilidade/definicoes/8` | precipitation reaction reaction that produces one or more insoluble p… | OpenStax |
| `solubilidade/definicoes/9` | solubility the extent to which a substance may be dissolved in water,… | OpenStax |
| `solubilidade/regras_openstax/cabecalho_soluveis/0` | / Soluble Ionic Compounds / contain these ions / exceptions | OpenStax |
| `solubilidade/regras_openstax/soluveis_grupo1_e_amonio/0` | / NH4+ group I cations: Li+ Na+ K+ Rb+ Cs+ / none | OpenStax |
| `solubilidade/regras_openstax/soluveis_cloretos_brometos_iodetos/0` | / Cl- Br- I- / compounds with Ag+, Hg22+, and Pb2+ | OpenStax |
| `solubilidade/regras_openstax/soluveis_fluoretos/0` | / F- / compounds with group 2 metal cations, Pb2+, and Fe3+ | OpenStax |
| `solubilidade/regras_openstax/soluveis_acetatos_bicarbonatos_nitratos_cloratos/0` | / C2H3O2- HCO3- NO3- ClO3- / none | OpenStax |
| `solubilidade/regras_openstax/soluveis_sulfatos/0` | / SO42- / compounds with Ag+, Ba2+, Ca2+, Hg22+, Pb2+ and Sr2+ | OpenStax |
| `solubilidade/regras_openstax/cabecalho_insoluveis/0` | / Insoluble Ionic Compounds / contain these ions / exceptions | OpenStax |
| `solubilidade/regras_openstax/insoluveis_carbonatos_cromatos_fosfatos_sulfetos/0` | / CO32- CrO42- PO43- S2- / compounds with group 1 cations and NH4+ | OpenStax |
| `solubilidade/regras_openstax/insoluveis_hidroxidos/0` | / OH- / compounds with group 1 cations and Ba2+ | OpenStax |
| `solubilidade/regras_openstax/como_usar/0` | The solubility guidelines in Table 4.1 may be used to predict whether… | OpenStax |
| `solubilidade/regras_openstax/como_usar/1` | One merely needs to identify all the ions present in the solution and… | OpenStax |
| `solubilidade/regras_openstax/exemplo_PbI2/0` | A vivid example of precipitation is observed when solutions of potass… | OpenStax |
| `solubilidade/regras_openstax/exemplo_PbI2/1` | This observation is consistent with the solubility guidelines: The on… | OpenStax |
| `solubilidade/regras_openstax/exemplo_PbI2/2` | Lead iodide is a bright yellow solid that was formerly used as an art… | OpenStax |
| `precipitados/AgCl/kps/0` | 1.6 ×× 10−10 | OpenStax |
| `precipitados/AgBr/kps/0` | 5.0 ×× 10−13 | OpenStax |
| `precipitados/AgI/kps/0` | 1.5 ×× 10−16 | OpenStax |
| `precipitados/PbCl2/kps/0` | 1.6 ×× 10−5 | OpenStax |
| `precipitados/PbI2/cor/1` | Lead iodide is a bright yellow solid that was formerly used as an art… | OpenStax |
| `precipitados/PbI2/kps/0` | 1.4 ×× 10−8 | OpenStax |
| `precipitados/PbCrO4/kps/0` | 2 ×× 10−16 | OpenStax |
| `precipitados/PbSO4/kps/0` | 1.3 ×× 10−8 | OpenStax |
| `precipitados/BaSO4/kps/0` | 2.3 ×× 10−8 | OpenStax |
| `precipitados/BaCrO4/kps/0` | 8.5 ×× 10−11 | OpenStax |
| `precipitados/CaCO3/kps/0` | 8.7 ×× 10−9 | OpenStax |
| `precipitados/CaF2/kps/0` | 4.0 ×× 10−11 | OpenStax |
| `precipitados/Ca(OH)2/kps/0` | 1.3 ×× 10−6 | OpenStax |
| `precipitados/Fe(OH)3/kps/0` | 4 ×× 10−38 | OpenStax |
| `precipitados/Fe(OH)2/kps/0` | 1.8 ×× 10−15 | OpenStax |
| `precipitados/Cu(OH)2/kps/0` | 2.2 ×× 10−20 | OpenStax |
| `precipitados/Al(OH)3/kps/0` | 2 ×× 10−32 | OpenStax |
| `precipitados/Mg(OH)2/kps/0` | 8.9 ×× 10−12 | OpenStax |
| `precipitados/CuS/kps/0` | 8.5 ×× 10−45 | OpenStax |
| `precipitados/PbS/kps/0` | 7 ×× 10−29 | OpenStax |
| `precipitados/CdS/kps/0` | 1.0 ×× 10−28 | OpenStax |
| `precipitados/MnS/kps/0` | 2.3 ×× 10−13 | OpenStax |
| `precipitados/Ag2CrO4/kps/0` | 9.0 ×× 10−12 | OpenStax |
| `precipitados/Ag2S/kps/0` | 1.6 ×× 10−49 | OpenStax |
| `precipitados/HgS/kps/0` | 1.6 ×× 10−54 | OpenStax |
| `precipitados/[Cu(NH3)4]2+/cor/5` | The blue color of the [Cu(NH3)4]2+ ion results because this ion absor… | OpenStax |
| `precipitados/kps_definicao/0` | The equilibrium constant for solubility equilibria such as this one i… | OpenStax |
| `precipitados/kps_definicao/1` | solubility product constant (Ksp) equilibrium constant for the dissol… | OpenStax |
| `precipitados/kps_definicao/2` | selective precipitation process in which ions are separated using dif… | OpenStax |
| `precipitados/kps_definicao/3` | molar solubility solubility of a compound expressed in units of moles… | OpenStax |
| `precipitados/kps_definicao/4` | common ion effect effect on equilibrium when a substance with an ion … | OpenStax |
| `precipitados/kps_definicao/5` | / Substance / Ksp at 25 °C | OpenStax |
| `marcha_de_cations/precipitacao_seletiva_openstax/0` | In solutions containing two or more ions that may form insoluble comp… | OpenStax |
| `marcha_de_cations/precipitacao_seletiva_openstax/1` | selective precipitation process in which ions are separated using dif… | OpenStax |
| `gravimetria/definicao/2` | A gravimetric analysis is one in which a sample is subjected to some … | OpenStax |
| `gravimetria/definicao/3` | Mass measurements of the sample, the isolated analyte, or some other … | OpenStax |
| `gravimetria/definicao/4` | gravimetric analysis quantitative chemical analysis method involving … | OpenStax |
| `gravimetria/definicao/5` | quantitative analysis the determination of the amount or concentratio… | OpenStax |
| `gravimetria/definicao/6` | analyte chemical species of interest | OpenStax |
| `gravimetria/tipos/1` | The required change of state in a gravimetric analysis may be achieve… | OpenStax |
| `gravimetria/tipos/2` | For example, the moisture (water) content of a sample is routinely de… | OpenStax |
| `gravimetria/etapas/precipitacao/0` | Also common are gravimetric techniques in which the analyte is subjec… | OpenStax |
| `gravimetria/etapas/filtracao_secagem_pesagem/0` | The precipitate is typically isolated from the reaction mixture by fi… | OpenStax |
| `gravimetria/etapas/filtracao_secagem_pesagem/1` | The mass of the precipitate may then be used, along with relevant sto… | OpenStax |
| `gravimetria/etapas/filtracao_secagem_pesagem/2` | Figure 4.17 Precipitate may be removed from a reaction mixture by fil… | OpenStax |
| `gravimetria/exemplos/sulfato_como_BaSO4/2` | A 0.4550-g solid mixture containing MgSO4 is dissolved in water and t… | OpenStax |
| `gravimetria/exemplos/sulfato_como_BaSO4/3` | 0.6168g BaSO4×1mol BaSO4233.43g BaSO4×1mol MgSO41mol BaSO4×120.37g Mg… | OpenStax |
| `gravimetria/exemplos/sulfato_como_BaSO4/4` | 69.91 | OpenStax |
| `gravimetria/analise_por_combustao/definicao/1` | The elemental composition of hydrocarbons and related compounds may b… | OpenStax |
| `gravimetria/analise_por_combustao/definicao/2` | In a combustion analysis, a weighed sample of the compound is heated … | OpenStax |
| `gravimetria/analise_por_combustao/definicao/3` | combustion analysis gravimetric technique used to determine the eleme… | OpenStax |
| `gravimetria/analise_por_combustao/o_que_se_pesa/0` | The complete combustion of hydrocarbons, for example, will yield carb… | OpenStax |
| `gravimetria/analise_por_combustao/o_que_se_pesa/1` | The gaseous combustion products are swept through separate, preweighe… | OpenStax |
| `gravimetria/analise_por_combustao/o_que_se_pesa/2` | The mass increase of each device corresponds to the mass of the absor… | OpenStax |
| `gravimetria/analise_por_combustao/exemplo_openstax/0` | A combustion analysis of a 0.00126-g sample of polyethylene yields 0.… | OpenStax |
| `gravimetria/analise_por_combustao/exemplo_openstax/1` | and the empirical formula for polyethylene is CH2. | OpenStax |
| `gravimetria/analise_por_combustao/exemplo_openstax/2` | 0.00394g CO2×1mol CO244.01 g×1mol C1mol CO2=8.95×10−5mol C | OpenStax |
| `gravimetria/analise_por_combustao/exemplo_openstax/3` | 0.00161g H2O×1mol H2O18.02g×2mol H1mol H2O=1.79×10−4mol H | OpenStax |
| `gravimetria/massas_molares/BaSO4/massa_molar/1` | 233.43 | OpenStax |
| `gravimetria/massas_molares/CO2/massa_molar/1` | 44.01 | OpenStax |
| `gravimetria/massas_molares/H2O/massa_molar/1` | 18.02 | OpenStax |
| `volumetria/definicoes/titulacao/1` | A typical titration analysis involves the use of a buret (Figure 4.16… | OpenStax |
| `volumetria/definicoes/titulacao/2` | titration analysis quantitative chemical analysis method that involve… | OpenStax |
| `volumetria/definicoes/titulante/3` | titrant solution containing a known concentration of substance that w… | OpenStax |
| `volumetria/definicoes/analito/0` | analyte chemical species of interest | OpenStax |
| `volumetria/definicoes/ponto_de_equivalencia/1` | The titrant and analyte undergo a chemical reaction of known stoichio… | OpenStax |
| `volumetria/definicoes/ponto_de_equivalencia/2` | equivalence point volume of titrant solution required to react comple… | OpenStax |
| `volumetria/definicoes/ponto_final/2` | Regardless of the approach taken to detect a titration’s equivalence … | OpenStax |
| `volumetria/definicoes/ponto_final/3` | Properly designed titration methods typically ensure that the differe… | OpenStax |
| `volumetria/definicoes/ponto_final/4` | end point measured volume of titrant solution that yields the change … | OpenStax |
| `volumetria/definicoes/indicador/0` | indicator substance added to the sample in a titration analysis to pe… | OpenStax |
| `volumetria/definicoes/indicador/1` | The halt of bubble formation in the classic vinegar analysis is one s… | OpenStax |
| `volumetria/definicoes/indicador/2` | acid-base indicator weak acid or base whose conjugate partner imparts… | OpenStax |
| `volumetria/definicoes/indicador/3` | color-change interval range in pH over which the color change of an i… | OpenStax |
| `volumetria/definicoes/indicador/4` | The color change interval (or pH interval) for an acid-base indicator… | OpenStax |
| `volumetria/definicoes/bureta/2` | buret device used for the precise delivery of variable liquid volumes… | OpenStax |
| `volumetria/definicoes/bureta/3` | Figure 4.16 (a) A student fills a buret in preparation for a titratio… | OpenStax |
| `volumetria/exemplo_openstax_4_14/0` | The end point in a titration of a 50.00-mL sample of aqueous HCl was … | OpenStax |
| `volumetria/exemplo_openstax_4_14/1` | 0.176 | OpenStax |
| `volumetria/indicadores/fenolftaleina/frases/0` | For example, phenolphthalein is a colorless substance in any aqueous … | OpenStax |
| `volumetria/indicadores/fenolftaleina/frases/1` | In more basic solutions where the hydronium ion concentration is less… | OpenStax |
| `volumetria/indicadores/alaranjado_de_metila/frases/0` | The anion of methyl orange, In−, is yellow, and the nonionized form, … | OpenStax |
| `volumetria/indicadores/escolha_do_indicador/0` | Figure 14.20 Titration curves for strong and weak acids illustrating … | OpenStax |
| `volumetria/indicadores/escolha_do_indicador/1` | Phenolphthalein, on the other hand, exhibits a color change interval … | OpenStax |
| `volumetria/indicadores/escolha_do_indicador/2` | If methyl orange is used in this titration, the solution will undergo… | OpenStax |
| `volumetria/constantes_de_acidez/acido_acetico_Ka/0` | 1.8 ×× 10−5 | OpenStax |
| `volumetria/constantes_de_acidez/acido_formico_Ka/0` | 1.8 ×× 10−4 | OpenStax |
| `volumetria/constantes_de_acidez/HF_Ka/0` | 6.4 ×× 10−4 | OpenStax |
| `volumetria/constantes_de_acidez/acido_carbonico_Ka1/0` | 4.3 ×× 10−7 | OpenStax |
| `volumetria/constantes_de_acidez/acido_carbonico_Ka2/0` | 4.7 ×× 10−11 | OpenStax |
| `volumetria/constantes_de_acidez/acido_fosforico_Ka1/0` | 7.5 ×× 10−3 | OpenStax |
| `volumetria/constantes_de_acidez/acido_fosforico_Ka2/0` | 6.2 ×× 10−8 | OpenStax |
| `volumetria/constantes_de_acidez/acido_fosforico_Ka3/0` | 4.2 ×× 10−13 | OpenStax |
| `volumetria/constantes_de_acidez/acido_oxalico_Ka1/0` | 6.0 ×× 10−2 | OpenStax |
| `volumetria/constantes_de_acidez/acido_oxalico_Ka2/0` | 6.1 ×× 10−5 | OpenStax |
| `volumetria/constantes_de_acidez/H2S_Ka1/0` | 8.9 ×× 10−8 | OpenStax |
| `volumetria/constantes_de_acidez/H2S_Ka2/0` | 1.0 ×× 10−19 | OpenStax |
| `volumetria/constantes_de_acidez/amonia_Kb/0` | 1.8 ×× 10−5 | OpenStax |
| `volumetria/constantes_de_acidez/cabecalho_apendice_H/0` | / Acid / Formula / Ka at 25 °C / Lewis Structure | OpenStax |
| `volumetria/constantes_de_acidez/cabecalho_apendice_I/0` | / Base / Lewis Structure / Kb at 25 °C | OpenStax |
| `volumetria/redox/permanganometria/exemplo_openstax/0` | 2MnO4−(aq)+5H2C2O4(aq)+6H+(aq)⟶10CO2(g)+2Mn2+(aq)+8H2O(l) | OpenStax |
| `volumetria/redox/potenciais_padrao/MnO4-/Mn2+/0` | +1.507 | OpenStax |
| `volumetria/redox/potenciais_padrao/Cr2O7 2-/Cr3+/0` | +1.232 | OpenStax |
| `volumetria/redox/potenciais_padrao/I2/I-/0` | +0.5355 | OpenStax |
| `volumetria/redox/potenciais_padrao/Fe3+/Fe2+/0` | +0.771 | OpenStax |
| `volumetria/redox/potenciais_padrao/Ce4+/Ce3+/0` | +1.61 | OpenStax |
| `volumetria/redox/potenciais_padrao/MnO4-/MnO2_meio_basico/0` | +0.558 | OpenStax |
| `volumetria/complexometria/EDTA_formula/3` | For example, the ligand EDTA, (HO2CCH2)2NCH2CH2N(CH2CO2H)2, coordinat… | OpenStax |
| `volumetria/complexometria/EDTA_hexadentado/3` | Figure 19.30 The ligand EDTA binds tightly to a variety of metal ions… | OpenStax |
| `volumetria/complexometria/dureza_da_agua/5` | Complexing agents often are used for water softening because they tie… | OpenStax |
| `coordenacao/definicoes/composto_de_coordenacao_ou_complexo/0` | coordination compound stable compound in which the central metal atom… | OpenStax |
| `coordenacao/definicoes/composto_de_coordenacao_ou_complexo/1` | coordination compound substance consisting of atoms, molecules, or io… | OpenStax |
| `coordenacao/definicoes/composto_de_coordenacao_ou_complexo/3` | complex ion ion consisting of a central atom surrounding molecules or… | OpenStax |
| `coordenacao/definicoes/composto_de_coordenacao_ou_complexo/4` | Another type of Lewis acid-base chemistry involves the formation of a… | OpenStax |
| `coordenacao/definicoes/metal_central/0` | central metal ion or atom to which one or more ligands is attached th… | OpenStax |
| `coordenacao/definicoes/metal_central/1` | The Lewis acid in coordination complexes, often called a central meta… | OpenStax |
| `coordenacao/definicoes/ligante/0` | ligand ion or neutral molecule attached to the central metal ion in a… | OpenStax |
| `coordenacao/definicoes/ligante/1` | ligand molecule or ion acting as a Lewis base in complex ion formatio… | OpenStax |
| `coordenacao/definicoes/ligante/3` | These ligands can be neutral molecules like H2O or NH3, or ions such … | OpenStax |
| `coordenacao/definicoes/atomo_doador/0` | donor atom atom in a ligand with a lone pair of electrons that forms … | OpenStax |
| `coordenacao/definicoes/ligacao_coordenada/0` | coordinate covalent bond (also, dative bond) covalent bond in which b… | OpenStax |
| `coordenacao/definicoes/ligacao_coordenada/1` | They primarily form coordinate covalent bonds, a form of the Lewis ac… | OpenStax |
| `coordenacao/definicoes/numero_de_coordenacao/0` | coordination number number of coordinate covalent bonds to the centra… | OpenStax |
| `coordenacao/definicoes/numero_de_coordenacao/1` | The coordination number of the central metal ion or atom is the numbe… | OpenStax |
| `coordenacao/definicoes/numero_de_coordenacao/2` | The coordination number for the silver ion in [Ag(NH3)2]+ is two (Fig… | OpenStax |
| `coordenacao/definicoes/numero_de_coordenacao/3` | For the copper(II) ion in [CuCl4]2−, the coordination number is four,… | OpenStax |
| `coordenacao/definicoes/numero_de_coordenacao/4` | The most common coordination numbers are two, four, and six, but exam… | OpenStax |
| `coordenacao/definicoes/monodentado/0` | monodentate ligand that attaches to a central metal through just one … | OpenStax |
| `coordenacao/definicoes/monodentado/1` | Each of these ligands is monodentate, from the Greek for “one toothed… | OpenStax |
| `coordenacao/definicoes/bidentado/0` | bidentate ligand ligand that coordinates to one central metal through… | OpenStax |
| `coordenacao/definicoes/bidentado/1` | Bidentate ligands are those in which two atoms coordinate to the meta… | OpenStax |
| `coordenacao/definicoes/bidentado/2` | For example, ethylenediamine (en, H2NCH2CH2NH2) contains two nitrogen… | OpenStax |
| `coordenacao/definicoes/polidentado/0` | polydentate ligand ligand that is attached to a central metal ion by … | OpenStax |
| `coordenacao/definicoes/polidentado/1` | Any ligand that bonds to a central metal ion by more than one donor a… | OpenStax |
| `coordenacao/definicoes/polidentado/2` | Tridentate ligands, tetradentate ligands, pentadentate ligands, and h… | OpenStax |
| `coordenacao/definicoes/quelato/0` | chelate complex formed from a polydentate ligand attached to a centra… | OpenStax |
| `coordenacao/definicoes/quelato/1` | chelating ligand ligand that attaches to a central metal ion by bonds… | OpenStax |
| `coordenacao/definicoes/quelato/2` | The term chelate (pronounced “KEY-late”) from the Greek for “claw” is… | OpenStax |
| `coordenacao/definicoes/quelato/3` | Many polydentate ligands are chelating ligands, and a complex consist… | OpenStax |
| `coordenacao/definicoes/quelato/4` | A chelating ligand holds the metal ion rather like a crab’s claw woul… | OpenStax |
| `coordenacao/definicoes/esfera_de_coordenacao/0` | coordination sphere central metal atom or ion plus the attached ligan… | OpenStax |
| `coordenacao/definicoes/esfera_de_coordenacao/1` | The coordination sphere consists of the central metal ion or atom plu… | OpenStax |
| `coordenacao/definicoes/esfera_de_coordenacao/2` | Brackets in a formula enclose the coordination sphere; species outsid… | OpenStax |
| `coordenacao/definicoes/contraion/1` | The chloride and nitrate anions in [Co(H2O)6]Cl2 and [Cr(en)3](NO3)3,… | OpenStax |
| `coordenacao/definicoes/contraion/2` | For example, in [Cr(H2O)4Cl2]Br, the coordination sphere (in brackets… | OpenStax |
| `coordenacao/definicoes/constante_de_formacao/0` | formation constant (Kf) (also, stability constant) equilibrium consta… | OpenStax |
| `coordenacao/definicoes/constante_de_formacao/1` | dissociation constant (Kd) equilibrium constant for the decomposition… | OpenStax |
| `coordenacao/ligantes/F-/0` | fluoro | OpenStax |
| `coordenacao/ligantes/Cl-/0` | chloro | OpenStax |
| `coordenacao/ligantes/Br-/0` | bromo | OpenStax |
| `coordenacao/ligantes/I-/0` | iodo | OpenStax |
| `coordenacao/ligantes/CN-/0` | cyano | OpenStax |
| `coordenacao/ligantes/NO3-/0` | nitrato | OpenStax |
| `coordenacao/ligantes/OH-/0` | hydroxo | OpenStax |
| `coordenacao/ligantes/O2-/0` | oxo | OpenStax |
| `coordenacao/ligantes/C2O4 2-/0` | oxalato | OpenStax |
| `coordenacao/ligantes/CO3 2-/0` | carbonato | OpenStax |
| `coordenacao/ligantes/H2O/1` | The four common exceptions are aqua (H2O), ammine (NH3), carbonyl (CO… | OpenStax |
| `coordenacao/ligantes/NH3/1` | The four common exceptions are aqua (H2O), ammine (NH3), carbonyl (CO… | OpenStax |
| `coordenacao/ligantes/CO/1` | The four common exceptions are aqua (H2O), ammine (NH3), carbonyl (CO… | OpenStax |
| `coordenacao/ligantes/en_etilenodiamina/1` | For example, ethylenediamine (en, H2NCH2CH2NH2) contains two nitrogen… | OpenStax |
| `coordenacao/ligantes/EDTA/1` | For example, the ligand EDTA, (HO2CCH2)2NCH2CH2N(CH2CO2H)2, coordinat… | OpenStax |
| `coordenacao/nomenclatura/origem/0` | The nomenclature of the complexes is patterned after a system suggest… | OpenStax |
| `coordenacao/nomenclatura/regra_1_cation_antes_do_anion/0` | If a coordination compound is ionic, name the cation first and the an… | OpenStax |
| `coordenacao/nomenclatura/regra_2_ligantes_antes_do_metal/0` | Name the ligands first, followed by the central metal. | OpenStax |
| `coordenacao/nomenclatura/regra_2_ligantes_antes_do_metal/1` | Name the ligands alphabetically. | OpenStax |
| `coordenacao/nomenclatura/regra_2_ligantes_antes_do_metal/2` | Negative ligands (anions) have names formed by adding -o to the stem … | OpenStax |
| `coordenacao/nomenclatura/regra_2_ligantes_antes_do_metal/3` | For most neutral ligands, the name of the molecule is used. | OpenStax |
| `coordenacao/nomenclatura/regra_2_ligantes_antes_do_metal/4` | The four common exceptions are aqua (H2O), ammine (NH3), carbonyl (CO… | OpenStax |
| `coordenacao/nomenclatura/regra_2_ligantes_antes_do_metal/5` | For example, name [Pt(NH3)2Cl4] as diamminetetrachloroplatinum(IV). | OpenStax |
| `coordenacao/nomenclatura/regra_3_prefixos/0` | If more than one ligand of a given type is present, the number is ind… | OpenStax |
| `coordenacao/nomenclatura/regra_3_prefixos/1` | Sometimes, the prefixes bis- (for two), tris- (for three), and tetrak… | OpenStax |
| `coordenacao/nomenclatura/regra_4_cation_ou_neutro_numeral_romano/0` | When the complex is either a cation or a neutral molecule, the name o… | OpenStax |
| `coordenacao/nomenclatura/regra_5_anion_sufixo_ato/0` | When the complex is an anion, the suffix -ate is added to the stem of… | OpenStax |
| `coordenacao/nomenclatura/regra_5_anion_sufixo_ato/1` | Sometimes, the Latin name of the metal is used when the English name … | OpenStax |
| `coordenacao/nomenclatura/regra_5_anion_sufixo_ato/2` | For example, ferrate is used instead of ironate, plumbate instead lea… | OpenStax |
| `coordenacao/nomenclatura/estado_de_oxidacao/0` | The oxidation state of the metal is determined based on the charges o… | OpenStax |
| `coordenacao/nomenclatura/exemplos/0` | / [Co(NH3)6]Cl3 / hexaamminecobalt(III) chloride | OpenStax |
| `coordenacao/nomenclatura/exemplos/1` | / [Pt(NH3)4Cl2]2+ / tetraamminedichloroplatinum(IV) ion | OpenStax |
| `coordenacao/nomenclatura/exemplos/2` | / [Ag(NH3)2]+ / diamminesilver(I) ion | OpenStax |
| `coordenacao/nomenclatura/exemplos/3` | / [Cr(H2O)4Cl2]Cl / tetraaquadichlorochromium(III) chloride | OpenStax |
| `coordenacao/nomenclatura/exemplos/4` | / [Co(H2NCH2CH2NH2)3]2(SO4)3 / tris(ethylenediamine)cobalt(III) sulfa… | OpenStax |
| `coordenacao/nomenclatura/exemplos/5` | / [Pt(NH3)2Cl4] / diamminetetrachloroplatinum(IV) | OpenStax |
| `coordenacao/nomenclatura/exemplos/6` | / [Ni(H2NCH2CH2NH2)2Cl2] / dichlorobis(ethylenediamine)nickel(II) | OpenStax |
| `coordenacao/nomenclatura/exemplos/7` | / [PtCl6]2− / hexachloroplatinate(IV) ion | OpenStax |
| `coordenacao/nomenclatura/exemplos/8` | / Na2[SnCl6] / sodium hexachlorostannate(IV) | OpenStax |
| `coordenacao/nomenclatura/exemplos/9` | The name of the complex is sodium hexachloroplatinate(IV), and the co… | OpenStax |
| `coordenacao/nomenclatura/exemplos/10` | The name is potassium trisoxalatoferrate(III) (note that tris is used… | OpenStax |
| `coordenacao/nomenclatura/exemplos/11` | K[Ag(CN)2]; coordination number two | OpenStax |
| `coordenacao/geometrias/NC2_linear/0` | / 2 / linear / [Ag(NH3)2]+ | OpenStax |
| `coordenacao/geometrias/NC3_trigonal_plana/0` | / 3 / trigonal planar / [Cu(CN)3]2− | OpenStax |
| `coordenacao/geometrias/NC4_tetraedrica/0` | / 4 / tetrahedral(d0 or d10), low oxidation states for M / [Ni(CO)4] | OpenStax |
| `coordenacao/geometrias/NC4_tetraedrica/1` | In tetrahedral complexes such as [Zn(CN)4]2− (Figure 19.20), each of … | OpenStax |
| `coordenacao/geometrias/NC4_quadrada_plana/0` | / 4 / square planar (d8) / [Ni(CN)4]2− | OpenStax |
| `coordenacao/geometrias/NC4_quadrada_plana/1` | In square planar complexes, such as [Pt(NH3)2Cl2], each ligand has tw… | OpenStax |
| `coordenacao/geometrias/NC5/0` | / 5 / trigonal bipyramidal / [CoCl5]2− | OpenStax |
| `coordenacao/geometrias/NC5/1` | / 5 / square pyramidal / [VO(CN)4]2− | OpenStax |
| `coordenacao/geometrias/NC6_octaedrica/0` | / 6 / octahedral / [CoCl6]3− | OpenStax |
| `coordenacao/geometrias/NC6_octaedrica/1` | Octahedral complexes have a coordination number of six, and the six d… | OpenStax |
| `coordenacao/geometrias/resumo/0` | The most common structures of the complexes in coordination compounds… | OpenStax |
| `coordenacao/geometrias/resumo/1` | Figure 19.14 The complexes (a) [Ag(NH3)2]+, (b) [Cu(Cl)4]2−, and (c) … | OpenStax |
| `coordenacao/geometrias/resumo/2` | For transition metals with a coordination number of four, two differe… | OpenStax |
| `coordenacao/geometrias/resumo/3` | Unlike main group atoms in which both the bonding and nonbonding elec… | OpenStax |
| `coordenacao/isomeria/geometrica_cis_trans/0` | geometric isomers isomers that differ in the way in which atoms are o… | OpenStax |
| `coordenacao/isomeria/geometrica_cis_trans/1` | cis configuration configuration of a geometrical isomer in which two … | OpenStax |
| `coordenacao/isomeria/geometrica_cis_trans/2` | trans configuration configuration of a geometrical isomer in which tw… | OpenStax |
| `coordenacao/isomeria/geometrica_cis_trans/3` | Transition metal complexes often exist as geometric isomers, in which… | OpenStax |
| `coordenacao/isomeria/geometrica_cis_trans/4` | For example, the octahedral [Co(NH3)4Cl2]+ ion has two isomers. | OpenStax |
| `coordenacao/isomeria/geometrica_cis_trans/5` | In the cis configuration, the two chloride ligands are adjacent to ea… | OpenStax |
| `coordenacao/isomeria/geometrica_cis_trans/6` | The other isomer, the trans configuration, has the two chloride ligan… | OpenStax |
| `coordenacao/isomeria/geometrica_cis_trans/7` | For example, the two isomers of [Co(NH3)4Cl2]NO3 differ in color; the… | OpenStax |
| `coordenacao/isomeria/optica/0` | optical isomer (also, enantiomer) molecule that is a nonsuperimposabl… | OpenStax |
| `coordenacao/isomeria/optica/1` | Another important type of isomers are optical isomers, or enantiomers… | OpenStax |
| `coordenacao/isomeria/optica/2` | This means that optical isomers are nonsuperimposable mirror images. | OpenStax |
| `coordenacao/isomeria/optica/3` | Unlike geometric isomers, pairs of optical isomers have identical pro… | OpenStax |
| `coordenacao/isomeria/optica/4` | The [Co(en)2Cl2]+ ion exhibits geometric isomerism (cis/trans), and i… | OpenStax |
| `coordenacao/isomeria/optica/5` | Figure 19.24 Three isomeric forms of [Co(en)2Cl2]+ exist. | OpenStax |
| `coordenacao/isomeria/de_ligacao/0` | linkage isomer coordination compound that possesses a ligand that can… | OpenStax |
| `coordenacao/isomeria/de_ligacao/1` | Linkage isomers occur when the coordination compound contains a ligan… | OpenStax |
| `coordenacao/isomeria/de_ligacao/2` | For example, the CN ligand can bind through the carbon atom (cyano) o… | OpenStax |
| `coordenacao/isomeria/de_ligacao/3` | Similarly, SCN− can be bound through the sulfur or nitrogen atom, aff… | OpenStax |
| `coordenacao/isomeria/de_ionizacao/0` | ionization isomer (or coordination isomer) isomer in which an anionic… | OpenStax |
| `coordenacao/isomeria/de_ionizacao/1` | Ionization isomers (or coordination isomers) occur when one anionic l… | OpenStax |
| `coordenacao/isomeria/de_ionizacao/2` | A simple example of two ionization isomers are [CoCl6][Br] and [CoCl5… | OpenStax |
| `coordenacao/isomeria/definicao_de_isomeros/0` | Isomers are different chemical species that have the same chemical fo… | OpenStax |
| `coordenacao/isomeria/definicao_de_isomeros/1` | Different geometric isomers of a substance are different chemical com… | OpenStax |
| `coordenacao/cisplatina/formula_e_nome/0` | Later work showed that the complex was cis-diamminedichloroplatinum(I… | OpenStax |
| `coordenacao/cisplatina/uso/0` | In 1978, the US Food and Drug Administration approved this compound, … | OpenStax |
| `coordenacao/cisplatina/uso/1` | In all cases, these are the cis isomers and never the trans isomers. | OpenStax |
| `coordenacao/cisplatina/historia/0` | In 1965, scientists at Michigan State University discovered that ther… | OpenStax |
| `coordenacao/cisplatina/isomero_trans/0` | Therefore, this complex is trans-diamminedichloroplatinum(II). | OpenStax |
| `coordenacao/cisplatina/isomero_trans/1` | Figure 19.22 The trans isomer of [Pt(NH3)2Cl2] has each ligand direct… | OpenStax |
| `coordenacao/cisplatina/geometria/1` | The inhibition of cell division indicated that this square planar com… | OpenStax |
| `coordenacao/campo_cristalino/definicao/0` | crystal field theory model that explains the energies of the orbitals… | OpenStax |
| `coordenacao/campo_cristalino/definicao/1` | This electrostatic model is crystal field theory (CFT). | OpenStax |
| `coordenacao/campo_cristalino/definicao/2` | In its pure form, CFT ignores any covalent bonding between ligands an… | OpenStax |
| `coordenacao/campo_cristalino/desdobramento_octaedrico/0` | crystal field splitting (Δoct) difference in energy between the t2g a… | OpenStax |
| `coordenacao/campo_cristalino/desdobramento_octaedrico/1` | The difference in energy between the eg and the t2g orbitals is calle… | OpenStax |
| `coordenacao/campo_cristalino/desdobramento_octaedrico/2` | Figure 19.34 In octahedral complexes, the eg orbitals are destabilize… | OpenStax |
| `coordenacao/campo_cristalino/orbitais_eg/0` | eg orbitals set of two d orbitals that are oriented on the Cartesian … | OpenStax |
| `coordenacao/campo_cristalino/orbitais_eg/1` | These two orbitals are called the eg orbitals (the symbol actually re… | OpenStax |
| `coordenacao/campo_cristalino/orbitais_t2g/0` | t2g orbitals set of three d orbitals aligned between the Cartesian ax… | OpenStax |
| `coordenacao/campo_cristalino/orbitais_t2g/1` | The other three orbitals, the dxy, dxz, and dyz orbitals, have lobes … | OpenStax |
| `coordenacao/campo_cristalino/energia_de_emparelhamento/0` | pairing energy (P) energy required to place two electrons with opposi… | OpenStax |
| `coordenacao/campo_cristalino/energia_de_emparelhamento/1` | The energy needed to pair up two electrons in a single orbital is cal… | OpenStax |
| `coordenacao/campo_cristalino/energia_de_emparelhamento/2` | When electrons fill the d orbitals, the relative magnitudes of Δoct a… | OpenStax |
| `coordenacao/campo_cristalino/spin_baixo/0` | low-spin complex complex in which the electrons minimize the total el… | OpenStax |
| `coordenacao/campo_cristalino/spin_baixo/1` | Complexes in which the electrons are paired because of the large crys… | OpenStax |
| `coordenacao/campo_cristalino/spin_baixo/2` | In [Fe(CN)6]4−, the strong field of six cyanide ligands produces a la… | OpenStax |
| `coordenacao/campo_cristalino/spin_baixo/3` | The six 3d electrons of the Fe2+ ion pair in the three t2g orbitals (… | OpenStax |
| `coordenacao/campo_cristalino/spin_alto/0` | high-spin complex complex in which the electrons maximize the total e… | OpenStax |
| `coordenacao/campo_cristalino/spin_alto/1` | Complexes such as the [Fe(H2O)6]2+ ion, in which the electrons are un… | OpenStax |
| `coordenacao/campo_cristalino/spin_alto/2` | In [Fe(H2O)6]2+, on the other hand, the weak field of the water molec… | OpenStax |
| `coordenacao/campo_cristalino/spin_alto/3` | For the six d electrons on the iron(II) center in [Fe(H2O)6]2+, there… | OpenStax |
| `coordenacao/campo_cristalino/spin_alto/4` | A similar line of reasoning shows why the [Fe(CN)6]3− ion is a low-sp… | OpenStax |
| `coordenacao/campo_cristalino/quais_dn_tem_spin_alto_e_baixo/0` | For which d-electron configurations will there be a difference betwee… | OpenStax |
| `coordenacao/campo_cristalino/quais_dn_tem_spin_alto_e_baixo/1` | d4, d5, d6, and d7 | OpenStax |
| `coordenacao/campo_cristalino/serie_espectroquimica/0` | I−<Br−<Cl−<F−<H2O<NH3<en<NO2−<CN− | OpenStax |
| `coordenacao/campo_cristalino/serie_espectroquimica/1` | The increasing crystal field splitting produced by ligands is express… | OpenStax |
| `coordenacao/campo_cristalino/serie_espectroquimica/2` | In this series, ligands on the left cause small crystal field splitti… | OpenStax |
| `coordenacao/campo_cristalino/serie_espectroquimica/7` | spectrochemical series ranking of ligands according to the magnitude … | OpenStax |
| `coordenacao/campo_cristalino/serie_espectroquimica/8` | strong-field ligand ligand that causes larger crystal field splittings | OpenStax |
| `coordenacao/campo_cristalino/serie_espectroquimica/9` | weak-field ligand ligand that causes small crystal field splittings | OpenStax |
| `coordenacao/campo_cristalino/tetraedrico/0` | The splitting is less than for octahedral complexes because the overl… | OpenStax |
| `coordenacao/campo_cristalino/tetraedrico/1` | 4; because Δtet is small, all tetrahedral complexes are high spin and… | OpenStax |
| `coordenacao/campo_cristalino/magnetismo/0` | Many transition metal complexes have unpaired electrons and hence are… | OpenStax |
| `coordenacao/campo_cristalino/magnetismo/1` | Molecules such as N2 and ions such as Na+ and [Fe(CN)6]4− that contai… | OpenStax |
| `coordenacao/campo_cristalino/magnetismo/2` | The measured magnetic moment of low-spin d6 [Fe(CN)6]4− confirms that… | OpenStax |
| `coordenacao/campo_cristalino/cor_complementar/0` | Likewise, when a color is missing from white light, the eye sees its … | OpenStax |
| `coordenacao/campo_cristalino/cor_complementar/1` | For example, when red photons are absorbed from white light, the eyes… | OpenStax |
| `coordenacao/campo_cristalino/cor_complementar/2` | When violet photons are removed from white light, the eyes see lemon … | OpenStax |
| `coordenacao/campo_cristalino/cor_complementar/3` | Complementary colors, those located across from each other on a color… | OpenStax |
| `coordenacao/campo_cristalino/cor_complementar/4` | For coordination compounds, the energy difference between the d orbit… | OpenStax |
| `coordenacao/campo_cristalino/cor_complementar/5` | In general, strong-field ligands cause a large split in the energies … | OpenStax |
| `coordenacao/campo_cristalino/cor_complementar/6` | Transition metal coordination compounds with these ligands are yellow… | OpenStax |
| `coordenacao/campo_cristalino/cor_complementar/7` | On the other hand, coordination compounds of transition metals with w… | OpenStax |
| `coordenacao/campo_cristalino/exemplo_Ti_H2O_6/0` | Colors of Complexes The octahedral complex [Ti(H2O)6]3+ has a single … | OpenStax |
| `coordenacao/campo_cristalino/exemplo_Ti_H2O_6/1` | The maximum absorbance corresponds to Δoct and occurs at 499 nm. | OpenStax |
| `coordenacao/campo_cristalino/exemplo_Ti_H2O_6/2` | Because the complex absorbs 600 nm (orange) through 450 (blue), the i… | OpenStax |
| `coordenacao/campo_cristalino/exemplo_Ti_H2O_6/3` | 3.99×10−19 | OpenStax |
| `coordenacao/cores/[Fe(H2O)6]2+/1` | For example, the iron(II) complex [Fe(H2O)6]SO4 appears blue-green be… | OpenStax |
| `coordenacao/cores/[Cu(H2O)6]2+/1` | The wavelength (energy) of the light absorbed corresponds to the visi… | OpenStax |
| `coordenacao/cores/ions_aquosos_figura_19_12/0` | Figure 19.12 Metal ions that contain partially filled d subshell usua… | OpenStax |
| `coordenacao/cores/ions_aquosos_figura_19_12/1` | This figure shows, from left to right, solutions containing [M(H2O)6]… | OpenStax |
| `coordenacao/cores/ions_aquosos_figura_19_12/2` | Figure 19.38 The partially filled d orbitals of the stable ions Cr3+(… | OpenStax |
| `coordenacao/cores/[Cu(NH3)4]2+/0` | The blue color of the [Cu(NH3)4]2+ ion results because this ion absor… | OpenStax |
| `coordenacao/cores/[Cu(NH3)4]2+/1` | (c) A solution of [Cu(NH3)4]2+ ions absorbs red and orange light, so … | OpenStax |
| `coordenacao/cores/[Co(NH3)4Cl2]+_cis_e_trans/0` | For example, the two isomers of [Co(NH3)4Cl2]NO3 differ in color; the… | OpenStax |
| `coordenacao/cores/[Fe(CN)6]4-/2` | In contrast, the low-spin iron(II) complex K4[Fe(CN)6] appears pale y… | OpenStax |
| `coordenacao/cores/Cu+_d10_incolor/0` | A solution containing [Cu(CN)2]−, for example, is colorless. | OpenStax |
| `coordenacao/cores/Cu+_d10_incolor/1` | Figure 19.40 (a) Copper(I) complexes with d10 configurations such as … | OpenStax |
| `coordenacao/cores/regra_d0_d10/0` | Figure 19.12 Metal ions that contain partially filled d subshell usua… | OpenStax |
| `coordenacao/constantes_de_formacao/[AlF6]3−/0` | 7 ×× 1019 | OpenStax |
| `coordenacao/constantes_de_formacao/[Cd(NH3)4]2+/0` | 1.3 ×× 107 | OpenStax |
| `coordenacao/constantes_de_formacao/[Cd(CN)4]2−/0` | 3 ×× 1018 | OpenStax |
| `coordenacao/constantes_de_formacao/[Co(NH3)6]2+/0` | 1.3 ×× 105 | OpenStax |
| `coordenacao/constantes_de_formacao/[Co(NH3)6]3+/0` | 2.3 ×× 1033 | OpenStax |
| `coordenacao/constantes_de_formacao/[Cu(CN)2]−/0` | 1.0 ×× 1016 | OpenStax |
| `coordenacao/constantes_de_formacao/[Cu(NH3)4]2+/0` | 1.7 ×× 1013 | OpenStax |
| `coordenacao/constantes_de_formacao/[Fe(CN)6]4−/0` | 1.5 ×× 1035 | OpenStax |
| `coordenacao/constantes_de_formacao/[Fe(CN)6]3−/0` | 2 ×× 1043 | OpenStax |
| `coordenacao/constantes_de_formacao/[Fe(SCN)6]3−/0` | 3.2 ×× 103 | OpenStax |
| `coordenacao/constantes_de_formacao/[HgCl4]2−/0` | 1.1 ×× 1016 | OpenStax |
| `coordenacao/constantes_de_formacao/[Ni(NH3)6]2+/0` | 2.0 ×× 108 | OpenStax |
| `coordenacao/constantes_de_formacao/[AgCl2]−/0` | 1.8 ×× 105 | OpenStax |
| `coordenacao/constantes_de_formacao/[Ag(CN)2]−/0` | 1 ×× 1021 | OpenStax |
| `coordenacao/constantes_de_formacao/[Ag(NH3)2]+/0` | 1.7 ×× 107 | OpenStax |
| `coordenacao/constantes_de_formacao/[Zn(CN)4]2−/0` | 2.1 ×× 1019 | OpenStax |
| `coordenacao/constantes_de_formacao/[Zn(OH)4]2−/0` | 2 ×× 1015 | OpenStax |
| `coordenacao/constantes_de_formacao/[Fe(SCN)]2+/0` | 8.9 ×× 102 | OpenStax |
| `coordenacao/constantes_de_formacao/[Ag(SCN)4]3−/0` | 1.2 ×× 1010 | OpenStax |
| `coordenacao/constantes_de_formacao/[PbI4]2−/0` | 3.0 ×× 104 | OpenStax |
| `coordenacao/constantes_de_formacao/[PtCl4]2−/0` | 1 ×× 1016 | OpenStax |
| `coordenacao/constantes_de_formacao/[Cu(CN)4]2−/0` | 1.0 ×× 1025 | OpenStax |
| `coordenacao/constantes_de_formacao/[Co(SCN)4]2−/0` | 1 ×× 103 | OpenStax |
| `coordenacao/constantes_de_formacao/cabecalho/0` | / Equilibrium / Kf | OpenStax |
| `coordenacao/configuracao_d_dos_ions/Sc3+/0` | This figure shows, from left to right, solutions containing [M(H2O)6]… | OpenStax |
| `coordenacao/configuracao_d_dos_ions/Cr3+/1` | (a) Cr3+ has a d3 configuration. | OpenStax |
| `coordenacao/configuracao_d_dos_ions/Fe2+/1` | The six 3d electrons of the Fe2+ ion pair in the three t2g orbitals (… | OpenStax |
| `coordenacao/configuracao_d_dos_ions/Cu2+/1` | (b) Cu2+ is d9, so there will be one unpaired electron. | OpenStax |
| `coordenacao/configuracao_d_dos_ions/Co3+/0` | (c) Co3+ has d6 valence electrons, so the crystal field splitting wil… | OpenStax |
| `coordenacao/configuracao_d_dos_ions/Cu+/0` | A coordination compound of the Cu+ ion has a d10 configuration, and a… | OpenStax |
| `coordenacao/complexos_na_natureza/visao_geral/0` | The hemoglobin in your blood, the chlorophyll in green plants, vitami… | OpenStax |
| `coordenacao/complexos_na_natureza/hemoglobina_heme/0` | The structure of heme (Figure 19.29), the iron-containing complex in … | OpenStax |
| `coordenacao/complexos_na_natureza/hemoglobina_heme/1` | Hemoglobin will only transport oxygen if the iron is Fe2+; oxidation … | OpenStax |
| `coordenacao/complexos_na_natureza/hemoglobina_heme/2` | Figure 19.16 The single ligand heme contains four nitrogen atoms that… | OpenStax |
| `coordenacao/complexos_na_natureza/hemoglobina_heme/3` | The ligand in heme (Figure 19.16) is a tetradentate ligand. | OpenStax |
| `coordenacao/complexos_na_natureza/clorofila/0` | Chlorophyll, the green pigment in plants, is a complex that contains … | OpenStax |
| `coordenacao/complexos_na_natureza/clorofila/1` | Plants appear green because chlorophyll absorbs red and purple light;… | OpenStax |
| `coordenacao/complexos_na_natureza/EDTA_e_quelantes/0` | Complexing agents often are used for water softening because they tie… | OpenStax |
| `coordenacao/complexos_na_natureza/EDTA_e_quelantes/1` | For example, the ligand EDTA, (HO2CCH2)2NCH2CH2N(CH2CO2H)2, coordinat… | OpenStax |
| `coordenacao/complexos_na_natureza/EDTA_e_quelantes/2` | BAL is now used to treat poisoning by heavy metals, such as arsenic, … | OpenStax |
| `coordenacao/complexos_na_natureza/galvanoplastia/0` | Thus, complexes such as [Ag(CN)2]− and [Au(CN)2]− are used extensivel… | OpenStax |
| `coordenacao/alfred_werner/6` | The nomenclature of the complexes is patterned after a system suggest… | OpenStax |
