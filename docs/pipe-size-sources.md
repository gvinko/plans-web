# Refrigerant pipe sizes: what was checked

17 December 2026. The pair-coil table came from the costing sheet. Of its 233 models, 37 have been compared with the maker's own document: 19 were changed, 18 already agreed. The other 196 are unchecked. Their sizes are left as they were and the app flags them.

Every page number below was read from the page itself. The Fujitsu brochures are the maker's documents, read from resellers' copies; links are in `src/data/pipeSources.js`.

## Corrected (19)

| Maker | Indoor | Outdoor | Was | Now | Liquid / gas mm | Document | Page |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Fujitsu General | ASTG09KMTC | AOTG09KMTC | 3/8 x 5/8 | 1/4 x 3/8 | 6.35 / 9.52 | Lifestyle Range FGAKMTD10/23 | 10 |
| Fujitsu General | ASTG12KMTC | AOTG12KMTC | 3/8 x 5/8 | 1/4 x 3/8 | 6.35 / 9.52 | Lifestyle Range FGAKMTD10/23 | 10 |
| Fujitsu General | ASTH18KMTD | AOTH18KMTD | 3/8 x 5/8 | 1/4 x 1/2 | 6.35 / 12.7 | Lifestyle Range FGAKMTD10/23 | 10 |
| Fujitsu General | ARTH24KHTA | AOTH24KBTA | 3/8 x 5/8 | 1/4 x 1/2 | 6.35 / 12.7 | Ducted Range FGADUCTED09/23 | 24 |
| Fujitsu General | ARTH30KHTA | AOTH30KBTA | 1/4 x 1/2 | 3/8 x 5/8 | 9.52 / 15.88 | Ducted Range FGADUCTED09/23 | 24 |
| Fujitsu General | ARTH45KHTA | AOTH45KBTA | 1/4 x 3/8 | 3/8 x 5/8 | 9.52 / 15.88 | Ducted Range FGADUCTED09/23 | 24 |
| Fujitsu General | ARTH60KHTA | AOTH60KBTA | 1/4 x 1/2 | 3/8 x 5/8 | 9.52 / 15.88 | Ducted Range FGADUCTED09/23 | 24 |
| Fujitsu General | ARTH30KHTA-HP | AOTH30KCTA | 1/4 x 1/2 | 3/8 x 5/8 | 9.52 / 15.88 | Ducted Range FGADUCTED09/23 | 25 |
| Fujitsu General | ARTH45KHTA-HP | AOTH45KCTA | 1/4 x 3/8 | 3/8 x 5/8 | 9.52 / 15.88 | Ducted Range FGADUCTED09/23 | 25 |
| Fujitsu General | ARTH60KHTB | AOTH60KCTA | 1/4 x 1/2 | 3/8 x 5/8 | 9.52 / 15.88 | Ducted Range FGADUCTED09/23 | 25 |
| Fujitsu General | ARTH45KHTA-3PH | AOTH45KRTA | 1/4 x 3/8 | 3/8 x 5/8 | 9.52 / 15.88 | Ducted Range FGADUCTED09/23 | 26 |
| Fujitsu General | ARTH60KHTA-3PH | AOTH60KRTA | 1/4 x 1/2 | 3/8 x 5/8 | 9.52 / 15.88 | Ducted Range FGADUCTED09/23 | 26 |
| Fujitsu General | ARTH24KMTAP | AOTH24KBTA | 3/8 x 5/8 | 1/4 x 1/2 | 6.35 / 12.7 | Ducted Range FGADUCTED09/23 | 22 |
| Fujitsu General | ARTH30KMTAP | AOTH30KBTA | 1/4 x 1/2 | 3/8 x 5/8 | 9.52 / 15.88 | Ducted Range FGADUCTED09/23 | 22 |
| Fujitsu General | ARTH45KMTAP | AOTH45KBTA | 1/4 x 3/8 | 3/8 x 5/8 | 9.52 / 15.88 | Ducted Range FGADUCTED09/23 | 22 |
| ActronAir | EVV13BS | CRV13BS | 3/8 x 5/8 | 3/8 x 3/4 | 9.52 / 19.05 | Guide 0525-137 Ver. 8 | 51 |
| ActronAir | EVV13BS | CRV13BT | 3/8 x 5/8 | 3/8 x 3/4 | 9.52 / 19.05 | Guide 0525-137 Ver. 8 | 51 |
| ActronAir | EVV15BS | CRV15BS | 1/4 x 1/2 | 3/8 x 3/4 | 9.52 / 19.05 | Guide 0525-137 Ver. 8 | 51 |
| ActronAir | EVV15BS | CRV15BT | 1/4 x 1/2 | 3/8 x 3/4 | 9.52 / 19.05 | Guide 0525-137 Ver. 8 | 51 |

**ARTH30KHTA-HP is a choice, not a plain error.** The brochure (page 25) gives 3/8 x 5/8. Fujitsu's installation quick reference (assist.generalairstage.com.au, article 6000282809, section 5.2) lists 1/4 x 1/2 as standard and 3/8 x 5/8 as optional for AOTH30KCTA and AOTH36KCTA. The extra gas past 30 m is 20 g/m or 40 g/m to suit. The app uses the brochure size and shows this note on the run.

## Already right (18)

| Maker | Indoor | Outdoor | Was | Size | Liquid / gas mm | Document | Page |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Fujitsu General | ASTH09KNCA | not listed | 1/4 x 3/8 | 1/4 x 3/8 | 6.35 / 9.52 | Comfort Range web page | web |
| Fujitsu General | ARTH36KHTA | AOTH36KBTA | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Ducted Range FGADUCTED09/23 | 24 |
| Fujitsu General | ARTH54KHTA | AOTH54KBTA | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Ducted Range FGADUCTED09/23 | 24 |
| Fujitsu General | ARTH36KHTA-HP | AOTH36KCTA | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Ducted Range FGADUCTED09/23 | 25 |
| Fujitsu General | ARTH54KHTA-HP | AOTH54KCTA | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Ducted Range FGADUCTED09/23 | 25 |
| Fujitsu General | ARTH36KHTA-3PH | AOTH36KRTA | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Ducted Range FGADUCTED09/23 | 26 |
| Fujitsu General | ARTH54KHTA-3PH | AOTH54KRTA | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Ducted Range FGADUCTED09/23 | 26 |
| Fujitsu General | ARTH09KSLAP | AOTH09KBTA | 1/4 x 3/8 | 1/4 x 3/8 | 6.35 / 9.52 | Ducted Range FGADUCTED09/23 | 20 |
| Fujitsu General | ARTH09KLLAP | AOTH09KBTA | 1/4 x 3/8 | 1/4 x 3/8 | 6.35 / 9.52 | Ducted Range FGADUCTED09/23 | 21 |
| Fujitsu General | ARTH12KSLAP | AOTH12KBTA | 1/4 x 3/8 | 1/4 x 3/8 | 6.35 / 9.52 | Ducted Range FGADUCTED09/23 | 20 |
| Fujitsu General | ARTH12KLLAP | AOTH12KBTA | 1/4 x 3/8 | 1/4 x 3/8 | 6.35 / 9.52 | Ducted Range FGADUCTED09/23 | 21 |
| Fujitsu General | ARTH18KSLAP | AOTH18KBTA | 1/4 x 1/2 | 1/4 x 1/2 | 6.35 / 12.7 | Ducted Range FGADUCTED09/23 | 20 |
| Fujitsu General | ARTH18KLLAP | AOTH18KBTA | 1/4 x 1/2 | 1/4 x 1/2 | 6.35 / 12.7 | Ducted Range FGADUCTED09/23 | 21 |
| Fujitsu General | ARTH18KMTAP | AOTH18KBTA | 1/4 x 1/2 | 1/4 x 1/2 | 6.35 / 12.7 | Ducted Range FGADUCTED09/23 | 22 |
| Fujitsu General | ARTH36KMTAP | AOTH36KBTA | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Ducted Range FGADUCTED09/23 | 22 |
| Fujitsu General | ARTH54KMTAP | AOTH54KBTA | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Ducted Range FGADUCTED09/23 | 22 |
| ActronAir | EVV17BS | CRV17BS | 3/8 x 3/4 | 3/8 x 3/4 | 9.52 / 19.05 | Guide 0525-137 Ver. 8 | 51 |
| ActronAir | EVV17BS | CRV17BT | 3/8 x 3/4 | 3/8 x 3/4 | 9.52 / 19.05 | Guide 0525-137 Ver. 8 | 51 |

## Waiting for approval

These are in the unchecked list, and their sizes are unchanged, but the maker's page has now been seen.

| Model | In the app | Maker | Source |
| --- | --- | --- | --- |
| ASTH22KMTD, ASTH24KMTD | 3/8 x 5/8 | 1/4 x 1/2 | Lifestyle Range, page 11 |
| ASTH24KNTA | 1/4 x 5/8 | 1/4 x 1/2 | Comfort Range web page |
| ASTH30KNTA | 1/4 x 1/2 | 3/8 x 5/8 | Comfort Range web page |
| CRV19BT / EVV19BS | 3/8 x 3/4 | 3/8 x 7/8 (no such coil in the app's list) | Guide 0525-137, page 51 |
| ARTH24KMTAP-HP | 3/8 x 5/8 | 1/4 x 1/2 (3/8 x 5/8 allowed) | Ducted Range, page 23; quick reference 5.2 |
| ARTH30KMTAP-HP | 1/4 x 1/2 | 3/8 x 5/8 (1/4 x 1/2 allowed) | Ducted Range, page 23; quick reference 5.2 |

Seven more agree with the maker: ASTH30KMTD, ASTH34KMTD, ASTH12KNCA, ASTH14KNCA, ASTH18KNTA, ASTH22KNTA, ASTH34KNTA.

## Unchecked (196)

| Model | Size in the app (not checked) |
| --- | --- |
| Lifefstyle ASTH22KMTD - 6kW R32 | 3/8 x 5/8 |
| Lifefstyle ASTH24KMTD - 7.1kW R32 | 3/8 x 5/8 |
| Lifefstyle ASTH30KMTD - 8.5kW R32 | 3/8 x 5/8 |
| Lifefstyle ASTH34KMTD - 9.5kW R32 | 3/8 x 5/8 |
| Comfort ASTH12KNCA - 3.4kW R32 | 1/4 x 3/8 |
| Comfort ASTH14KNCA - 4.2kW R32 | 1/4 x 3/8 |
| Comfort ASTH18KNTA - 5kW R32 | 1/4 x 1/2 |
| Comfort ASTH22KNTA - 6kW R32 | 1/4 x 1/2 |
| Comfort ASTH24KNTA - 7.1kW R32 | 1/4 x 5/8 |
| Comfort ASTH30KNTA - 8.5kW R32 | 1/4 x 1/2 |
| Comfort ASTH34KNTA - 9.4kW R32 | 3/8 x 5/8 |
| Daikin Zena FTXJ25T-W White - 2.5kW | 1/4 x 3/8 |
| Daikin Zena FTXJ35T-W White - 3.5kW | 1/4 x 3/8 |
| Daikin Zena FTXJ50T-W White - 5.0kW | 1/4 x 1/2 |
| Daikin Zena FTXJ60T-W White - 6.0kW | 1/4 x 5/8 |
| Daikin Zena FTXJ25T-K Black - 2.5kW | 1/4 x 3/8 |
| Daikin Zena FTXJ35T-K Black - 3.5kW | 1/4 x 3/8 |
| Daikin Zena FTXJ50T-K Black - 5.0kW | 1/4 x 1/2 |
| Daikin Zena FTXJ60T-K Black - 6.0kW | 1/4 x 5/8 |
| Daikin Alira X FTXM20A - 2.2kW | 1/4 x 3/8 |
| Daikin Alira X FTXM25A - 2.5kW | 1/4 x 3/8 |
| Daikin Alira X FTXM35A - 3.5kW | 1/4 x 3/8 |
| Daikin Alira X FTXM46A - 4.6kW | 1/4 x 1/2 |
| Daikin Alira X FTXM50A - 5.0kW | 1/4 x 1/2 |
| Daikin Alira X FTXM60A - 6.0kW | 1/4 x 5/8 |
| Daikin Alira X FTXM71A - 7.1kW | 1/4 x 5/8 |
| Daikin Alira X Cool Only FTKM20Y - 2.2kW | 1/4 x 3/8 |
| Daikin Alira X Cool Only FTKM25Y - 2.5kW | 1/4 x 3/8 |
| Daikin Alira X Cool Only FTKM35Y - 3.5kW | 1/4 x 3/8 |
| Daikin Alira X Cool Only FTKM46W - 4.6kW | 1/4 x 1/2 |
| Daikin Alira X Cool Only FTKM50W - 5.0kW | 1/4 x 1/2 |
| Daikin Alira X Cool Only FTKM60W - 6.0kW | 1/4 x 5/8 |
| Daikin Alira X Cool Only FTKM71W - 7.1kW | 1/4 x 5/8 |
| Daikin Cora FTXV20W - 2.0kW | 1/4 x 3/8 |
| Daikin Cora FTXV25W - 2.5kW | 1/4 x 3/8 |
| Daikin Cora FTXV35W - 3.5kW | 1/4 x 3/8 |
| Daikin Cora FTXV46W - 4.6kW | 1/4 x 1/2 |
| Daikin Cora FTXV50W - 5.0kW | 1/4 x 1/2 |
| Daikin Cora FTXV60W - 6.0kW | 1/4 x 5/8 |
| Daikin Cora FTXV71W - 7.1kW | 1/4 x 5/8 |
| Daikin XL Premium FTXM85W - 8.5kW | 3/8 x 5/8 |
| Daikin XL Premium FTXM95W - 9.5kW | 3/8 x 5/8 |
| Daikin XL FTXV80W - 8.0kW | 3/8 x 5/8 |
| Daikin XL FTXV90W - 9.0kW | 3/8 x 5/8 |
| Daikin Lite FTXF20W - 2.0kW | 1/4 x 3/8 |
| Daikin Lite FTXF25W - 2.5kW | 1/4 x 3/8 |
| Daikin Lite FTXF35W - 3.5kW | 1/4 x 3/8 |
| Daikin Lite FTXF46W - 4.6kW | 1/4 x 1/2 |
| Daikin Lite FTXF50W - 5.0kW | 1/4 x 1/2 |
| Daikin Lite FTXF60W - 6.0kW | 1/4 x 5/8 |
| Daikin Lite FTXF71W - 7.1kW | 1/4 x 5/8 |
| Daikin Lite Cool Only FTKF20T - 2.0kW | 1/4 x 3/8 |
| Daikin Lite Cool Only FTKF25T - 2.5kW | 1/4 x 3/8 |
| Daikin Lite Cool Only FTKF35T - 3.5kW | 1/4 x 3/8 |
| Daikin Lite Cool Only FTKF46T - 4.6kW | 1/4 x 1/2 |
| Daikin Lite Cool Only FTKF50T - 5.0kW | 1/4 x 1/2 |
| Daikin Lite Cool Only FTKF60T - 6.0kW | 1/4 x 5/8 |
| Daikin Lite Cool Only FTKF71T - 7.1kW | 1/4 x 5/8 |
| Daikin Floor Standing FVXM25Y - 2.5kW | 1/4 x 3/8 |
| Daikin Floor Standing FVXM35Y - 3.5kW | 1/4 x 3/8 |
| Daikin Floor Standing FVXM45Y - 4.5kW | 1/4 x 1/2 |
| Daikin Floor Standing FVXM50Y - 5.0kW | 1/4 x 1/2 |
| Daikin Floor Standing FVXM60Y - 6.0kW | 1/4 x 5/8 |
| Daikin Floor Standing FVXM71Y - 7.1kW | 1/4 x 5/8 |
| Mitsubishi MSZ-AP20VGD2 - 2.0kW AP Series | 1/4 x 3/8 |
| Mitsubishi MSZ-AP25VGKD2 - 2.5kW AP Series | 1/4 x 3/8 |
| Mitsubishi MSZ-AP35VGKD2 - 3.5kW AP Series | 1/4 x 3/8 |
| Mitsubishi MSZ-AP42VGKD2 - 4.2kW AP Series | 1/4 x 1/2 |
| Mitsubishi MSZ-AP50VGKD2 - 5.0kW AP Series | 1/4 x 1/2 |
| Mitsubishi MSZ-AP60VGKD2 - 6.0kW AP Series | 1/4 x 5/8 |
| Mitsubishi MSZ-AP71VGKD2 - 7.1kW AP Series | 3/8 x 5/8 |
| Mitsubishi MSZ-AP80VGKD2 - 7.8kW AP Series | 3/8 x 5/8 |
| Mitsubishi MSZ-AS90VGD2 - 9.0kW AS Series | 3/8 x 5/8 |
| Mitsubishi MSZ-LN25VGD (White/Black/Red) - 2.5kW | 1/4 x 3/8 |
| Mitsubishi MSZ-LN35VGD (White/Black/Red) - 3.5kW | 1/4 x 3/8 |
| Mitsubishi MSZ-LN50VGD (White/Black/Red) - 5.0kW | 1/4 x 1/2 |
| Mitsubishi MSZ-LN60VGD (White/Black/Red) - 6.1kW | 1/4 x 5/8 |
| Mitsubishi MSZ-EF25VGKD (White/Black/Silver) - 2.5kW | 1/4 x 3/8 |
| Mitsubishi MSZ-EF35VGKD (White/Black/Silver) - 3.5kW | 1/4 x 3/8 |
| Mitsubishi MSZ-EF42VGKD (White/Black/Silver) - 4.2kW | 1/4 x 1/2 |
| Mitsubishi MSZ-EF50VGKD (White/Black/Silver) - 5.0kW | 1/4 x 1/2 |
| Mitsubishi MFZ-KW25VG2 Floor Console - 2.5kW | 1/4 x 3/8 |
| Mitsubishi MFZ-KW35VG2 Floor Console - 3.5kW | 1/4 x 3/8 |
| Mitsubishi MFZ-KW42VG2 Floor Console - 4.2kW | 1/4 x 1/2 |
| Mitsubishi MFZ-KW50VG2 Floor Console - 5.0kW | 1/4 x 1/2 |
| Mitsubishi MFZ-KW60VG2 Floor Console - 6.0kW | 1/4 x 5/8 |
| Actron Serene 2 WRC/WRE-026CS - 2.65kW | 1/4 x 3/8 |
| Actron Serene 2 WRC/WRE-035CS - 3.50kW | 1/4 x 3/8 |
| Actron Serene 2 WRC/WRE-050CS - 5.00kW | 1/4 x 1/2 |
| Actron Serene 2 WRC/WRE-072CS - 7.20kW | 3/8 x 5/8 |
| Actron Serene 2 WRC/WRE-085CS - 8.50kW | 3/8 x 5/8 |
| ARTH65KHTA-3PH 18kW High Static 3 Phase R32 | 3/8 x 3/4 |
| ARTH72KHTA-3PH 20kW High Static 3 Phase R32 | 3/8 x 3/4 |
| ARTH90KHTA-3PH 22.4kW High Static 3 Phase R32 | 3/8 x 3/4 |
| ARTH24KMTAP-HP 7.1kW Mid Static Slimline (HP) R32 | 3/8 x 5/8 |
| ARTH30KMTAP-HP 8.5kW Mid Static Slimline (HP) R32 | 1/4 x 1/2 |
| Fujitsu ARTG72LATU 20.3kW 3 Phase R410a | 3/8 x 3/4 |
| Fujitsu ARTG65LHTA 18kW 3 Phase R410a | 3/8 x 3/4 |
| Fujitsu ARTG90LATU 25kW 3 Phase R410a | 1/4 x 1/2 |
| Fujitsu ARTG30LHTA 9kW Single Phase R410a (OLD STOCK) | 3/8 x 5/8 |
| Fujitsu ARTG36LHTA 10.5kW Single Phase R410a (OLD STOCK) | 1/4 x 1/2 |
| Fujitsu ARTG45LHTA 12.5kW Single Phase R410a (OLD STOCK) | 1/4 x 3/8 |
| Fujitsu ARTG45LHTAC COMPACT 12.5kW Single Phase R410a (OLD STOCK) | 1/4 x 3/8 |
| Daikin FDYAN50A-C2V 5.0kW Standard Single Phase | 1/4 x 1/2 |
| Daikin FDYAN60A-C2V 6.0kW Standard Single Phase | 1/4 x 1/2 |
| Daikin FDYAN71A-C2V 7.1kW Standard Single Phase | 3/8 x 5/8 |
| Daikin FDYAN85A-C2V 8.5kW Standard Single Phase | 1/4 x 1/2 |
| Daikin FDYAN100A-C2V 10.0kW Standard Single Phase | 3/8 x 5/8 |
| Daikin FDYAN125A-C2V 12.5kW Standard Single Phase | 1/4 x 3/8 |
| Daikin FDYAN140A-C2V 14.0kW Standard Single Phase | 3/8 x 5/8 |
| Daikin FDYAN160A-C2V 15.5kW Standard Single Phase | 1/4 x 1/2 |
| Daikin FDYAN71A-C2Y 7.1kW Standard 3 Phase | 3/8 x 5/8 |
| Daikin FDYAN85A-C2Y 8.5kW Standard 3 Phase | 1/4 x 1/2 |
| Daikin FDYAN100A-C2Y 10.0kW Standard 3 Phase | 3/8 x 5/8 |
| Daikin FDYAN125A-C2Y 12.5kW Standard 3 Phase | 1/4 x 3/8 |
| Daikin FDYAN140A-C2Y 14.0kW Standard 3 Phase | 3/8 x 5/8 |
| Daikin FDYAN160A-C2Y 15.5kW Standard 3 Phase | 1/4 x 1/2 |
| Daikin FDYA71A9-C2V 7.1kW Premium Single Phase | 3/8 x 5/8 |
| Daikin FDYA85A9-C2V 8.5kW Premium Single Phase | 1/4 x 1/2 |
| Daikin FDYA100A9-C2V 10.0kW Premium Single Phase | 3/8 x 5/8 |
| Daikin FDYA125A9-C2V 12.5kW Premium Single Phase | 1/4 x 3/8 |
| Daikin FDYA140A9-C2V 14.0kW Premium Single Phase | 3/8 x 5/8 |
| Daikin FDYA160A9-C2V 16.0kW Premium Single Phase | 1/4 x 1/2 |
| Daikin FDYA180A-DV 18.0kW Premium Single Phase | 3/8 x 3/4 |
| Daikin FDYA180A-DY 18.0kW Premium 3 Phase | 3/8 x 3/4 |
| Daikin FDYA200A-DY 20.0kW Premium 3 Phase | 3/8 x 3/4 |
| Daikin FBA71B-CC2V 7.1kW Slimline Single Phase | 3/8 x 5/8 |
| Daikin FBA85B-CC2V 8.5kW Slimline Single Phase | 1/4 x 1/2 |
| Daikin FBA85B-CC2Y 8.5kW Slimline 3 Phase | 1/4 x 1/2 |
| Daikin FBA50BA-VC2V 5.0kW Premium Slimline Single Phase | 1/4 x 1/2 |
| Daikin FBA60BA-VC2V 6.0kW Premium Slimline Single Phase | 1/4 x 1/2 |
| Daikin FBA71B-VC2V 7.1kW Premium Slimline Single Phase | 3/8 x 5/8 |
| Daikin FBA85B-VC2V 8.5kW Premium Slimline Single Phase | 1/4 x 1/2 |
| Daikin FBA100B-VF2V 10.0kW Premium Slimline Single Phase | 3/8 x 5/8 |
| Daikin FBA125B-VF2V 12.5kW Premium Slimline Single Phase | 1/4 x 3/8 |
| Daikin FBA140B-VF2V 14.0kW Premium Slimline Single Phase | 3/8 x 5/8 |
| Daikin FBA71B-VC2Y 7.1kW Premium Slimline 3 Phase | 3/8 x 5/8 |
| Daikin FBA85B-VC2Y 8.5kW Premium Slimline 3 Phase | 1/4 x 1/2 |
| Daikin FBA100B-VF2Y 10.0kW Premium Slimline 3 Phase | 3/8 x 5/8 |
| Daikin FBA125B-VF2Y 12.5kW Premium Slimline 3 Phase | 1/4 x 3/8 |
| Daikin FBA140B-VF2Y 14.0kW Premium Slimline 3 Phase | 3/8 x 5/8 |
| Daikin FDYBA25A-G2V 2.5kW Bulkhead Ducted | 1/4 x 3/8 |
| Daikin FDYBA35A-G2V 3.5kW Bulkhead Ducted | 1/4 x 3/8 |
| Daikin FDYBA50A-G2V 5.0kW Bulkhead Ducted | 1/4 x 1/2 |
| Daikin FDYBA60A-G2V 6.0kW Bulkhead Ducted | 1/4 x 1/2 |
| Daikin FDYBA71A-G2V 7.1kW Bulkhead Ducted | 3/8 x 5/8 |
| Daikin FDYUA71A9-2V4Z24 7.1kW Premium Underfloor (1Ph) | 3/8 x 5/8 |
| Daikin FDYUA125A9-2V4Z24 12.5kW Premium Underfloor (1Ph) | 1/4 x 3/8 |
| Daikin FDYUA160A9-2V4Z24 16.0kW Premium Underfloor (1Ph) | 1/4 x 1/2 |
| Daikin FDYUAN71A-2V4Z24 7.1kW Inverter Underfloor (1Ph) | 3/8 x 5/8 |
| Daikin FDYUAN125A-2V4Z24 12.5kW Inverter Underfloor (1Ph) | 1/4 x 3/8 |
| Daikin FDYUAN160A-2V4Z24 15.5kW Inverter Underfloor (1Ph) | 1/4 x 1/2 |
| Daikin FDYUAN71A-2Y4Z24 7.1kW Inverter Underfloor (3Ph) | 3/8 x 5/8 |
| Daikin FDYUAN125A-2Y4Z24 12.5kW Inverter Underfloor (3Ph) | 1/4 x 3/8 |
| Daikin FDYUAN160A-2Y4Z24 15.5kW Inverter Underfloor (3Ph) | 1/4 x 1/2 |
| Mitsubishi PEAD-M50JAAD 5.0kW Low Profile Ducted (1Ph) | 1/4 x 1/2 |
| Mitsubishi PEAD-M60JAAD 6.0kW Low Profile Ducted (1Ph) | 1/4 x 1/2 |
| Mitsubishi PEAD-M71JAAD 7.1kW Low Profile Ducted (1Ph) | 3/8 x 5/8 |
| Mitsubishi PEAD-M100JAAD 10.0kW Low Profile Ducted (1Ph) | 3/8 x 5/8 |
| Mitsubishi PEAD-M125JAAD 12.0kW Low Profile Ducted (1Ph) | 3/8 x 5/8 |
| Mitsubishi PEAD-M140JAAD 14.0kW Low Profile Ducted (1Ph) | 3/8 x 5/8 |
| Mitsubishi PEA-M100GAA 10.0kW Ducted (1Ph) | 3/8 x 5/8 |
| Mitsubishi PEA-M125GAA 12.0kW Ducted (1Ph) | 3/8 x 5/8 |
| Mitsubishi PEA-M140GAA 14.0kW Ducted (1Ph) | 3/8 x 5/8 |
| Mitsubishi PEA-M100HAA 10.0kW 2-Piece Ducted (1Ph) | 3/8 x 5/8 |
| Mitsubishi PEA-M125HAA 12.0kW 2-Piece Ducted (1Ph) | 3/8 x 5/8 |
| Mitsubishi PEA-M140HAA 14.0kW 2-Piece Ducted (1Ph) | 3/8 x 5/8 |
| Mitsubishi PEA-M100YGAA 10.0kW Power Inverter (3Ph) | 3/8 x 5/8 |
| Mitsubishi PEA-M125YGAA 12.5kW Power Inverter (3Ph) | 1/4 x 3/8 |
| Mitsubishi PEA-M140YGAA 14.0kW Power Inverter (3Ph) | 3/8 x 5/8 |
| Mitsubishi PEA-M160YHAA 16.0kW Power Inverter (3Ph) | 1/4 x 1/2 |
| Mitsubishi PEA-M180YLAA 18.0kW Power Inverter (3Ph) | 3/8 x 3/4 |
| Mitsubishi PEA-M200YLAA 20.0kW Power Inverter (3Ph) | 3/8 x 3/4 |
| Mitsubishi PEA-M250YLAA 24.5kW Power Inverter (3Ph) | 1/4 x 1/2 |
| Mitsubishi SEZ-M25DA3 2.5kW Bulkhead Ducted | 1/4 x 3/8 |
| Mitsubishi SEZ-M35DA3 3.5kW Bulkhead Ducted | 1/4 x 3/8 |
| Mitsubishi SEZ-M50DA3 5.0kW Bulkhead Ducted | 1/4 x 1/2 |
| Mitsubishi SEZ-M60DA3 6.0kW Bulkhead Ducted | 1/4 x 1/2 |
| Mitsubishi SEZ-M71DA3 7.1kW Bulkhead Ducted | 3/8 x 5/8 |
| Actron Aires CRS10AS / EVA10AS - 10.0kW (1Ph) | 3/8 x 5/8 |
| Actron Aires CRS13AS / EVA13AS - 13.0kW (1Ph) | 3/8 x 5/8 |
| Actron Aires CRS15AS / EVA15AS - 15.4kW (1Ph) | 3/8 x 5/8 |
| Actron Aires CRS17AS / EVA17AS - 17.0kW (1Ph) | 3/8 x 3/4 |
| Actron Aires CRS13AT / EVA13AS - 13.0kW (3Ph) | 3/8 x 5/8 |
| Actron Aires CRS15AT / EVA15AS - 15.2kW (3Ph) | 3/8 x 5/8 |
| Actron Aires CRS17AT / EVA17AS - 17.0kW (3Ph) | 3/8 x 3/4 |
| Actron Aires CRS20AT / EVA20AS - 19.0kW (3Ph) | 3/8 x 3/4 |
| Actron Aires CRS23AT / EVA23AS - 22.3kW (3Ph) | 3/8 x 3/4 |
| Actron Advance CRV19BT / EVV19BS - 19.0kW (3Ph) | 3/8 x 3/4 |
| Actron Advance CRV210T / EVV210S - 19.0kW (3Ph) | 3/8 x 3/4 |
| Actron Advance CRV240T / EVV240S - 21.0kW (3Ph) | 3/8 x 3/4 |
| Actron UltraSlim LRC071 / LRE071 - 7.3kW | 3/8 x 5/8 |
| Actron UltraSlim LRC100 / LRE100 - 10.5kW | 1/4 x 1/2 |
| Actron UltraSlim URC125 / LRE125 - 12.9kW | 3/8 x 5/8 |
| Actron UltraSlim URC140 / LRE140 - 14.0kW | 3/8 x 5/8 |
| Actron UltraSlim LRC170 / LRE170 - 17.0kW | 3/8 x 3/4 |

---

# 18 December 2026: 81 more checked

Read again from each document itself on 18 December 2026. Daikin's table pages were read as page images, because the text copy merges cells across model columns. Now 118 of 233 models are checked, 47 are corrected, 5 have no coil filled in, and 114 are still unchecked and flagged.

## Corrected (28)

| Indoor | Outdoor | Was | Maker | Liquid / gas mm | Document | Page |
| --- | --- | --- | --- | --- | --- | --- |
| ASTH22KMTD | — | 3/8 x 5/8 | 1/4 x 1/2 | 6.35 / 12.7 | Fujitsu Lifestyle Next web page | web |
| ASTH24KMTD | — | 3/8 x 5/8 | 1/4 x 1/2 | 6.35 / 12.7 | Fujitsu Lifestyle Next web page | web |
| ASTH24KNTA | — | 1/4 x 5/8 | 1/4 x 1/2 | 6.35 / 12.7 | Fujitsu Comfort web page | web |
| ASTH30KNTA | — | 1/4 x 1/2 | 3/8 x 5/8 | 9.52 / 15.88 | Fujitsu Comfort web page | web |
| ARTH24KMTAP-HP | AOTH24KCTA | 3/8 x 5/8 | 1/4 x 1/2 | 6.35 / 12.7 | Fujitsu FGADUCTED09/23 | 23 |
| ARTH30KMTAP-HP | AOTH30KCTA | 1/4 x 1/2 | 3/8 x 5/8 | 9.52 / 15.88 | Fujitsu FGADUCTED09/23 | 23 |
| ARTG36LHTA | AOTG36LBTC | 1/4 x 1/2 | 3/8 x 5/8 | 9.52 / 15.88 | Fujitsu General Assist (ARTG30-45LHTA manual) | web |
| ARTG45LHTA | AOTG45LBTC | 1/4 x 3/8 | 3/8 x 5/8 | 9.52 / 15.88 | Fujitsu General Assist (ARTG30-45LHTA manual) | web |
| ARTG45LHTA | AOTG45LBTC | 1/4 x 3/8 | 3/8 x 5/8 | 9.52 / 15.88 | Fujitsu General Assist (ARTG30-45LHTA manual) | web |
| FDYAN85AV1 | RZA85C2V1 | 1/4 x 1/2 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 26 |
| FDYAN125AV1 | RZA125C2V1 | 1/4 x 3/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 26 |
| FDYAN160AV1 | RZA160C2V1 | 1/4 x 1/2 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 26 |
| FDYAN85AV1 | RZA85C2Y1 | 1/4 x 1/2 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 27 |
| FDYAN125AV1 | RZA125C2Y1 | 1/4 x 3/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 27 |
| FDYAN160AV1 | RZA160C2Y1 | 1/4 x 1/2 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 27 |
| FDYA85AV19 | RZAS85C2V1 | 1/4 x 1/2 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 24 |
| FDYA125AV19 | RZAS125C2V1 | 1/4 x 3/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 24 |
| FDYA160AV19 | RZAS160C2V1 | 1/4 x 1/2 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 24 |
| FBA85BVMA | RZAC85C2V1 | 1/4 x 1/2 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 28 |
| FBA85BVMA | RZAC85C2Y1 | 1/4 x 1/2 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 29 |
| FBA85BVMA | RZAV85C2V1 | 1/4 x 1/2 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 28 |
| FBA125BVMA | RZAV125F2V1 | 1/4 x 3/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 28 |
| FBA85BVMA | RZAV85C2Y1 | 1/4 x 1/2 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 29 |
| FBA125BVMA | RZAV125F2Y1 | 1/4 x 3/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 29 |
| FDYBA71AV1 | RZAC71G2V1 | 3/8 x 5/8 | 1/4 x 1/2 | 6.35 / 12.7 | Daikin PCDUAU0126 | 30 |
| PEAD-M60JAAD | SUZ-M60VAD2-A | 1/4 x 1/2 | 1/4 x 5/8 | 6.35 / 15.88 | Mitsubishi DUCTED_BRO_AUG_2026 | 26 |
| PEA-M125GAA | PUZ-ZM125YKA2-A | 1/4 x 3/8 | 3/8 x 5/8 | 9.52 / 15.88 | Mitsubishi DUCTED_BRO_AUG_2026 | 28 |
| PEA-M160HAA | PUZ-ZM160YKA | 1/4 x 1/2 | 3/8 x 3/4 | 9.52 / 19.05 | Mitsubishi DUCTED_BRO_AUG_2026 | 30 |

The six "waiting for approval" models above are included, after re-reading their pages: ASTH22KMTD, ASTH24KMTD, ASTH24KNTA, ASTH30KNTA, ARTH24KMTAP-HP and ARTH30KMTAP-HP. Both HP units allow a second size on Fujitsu's quick reference; the run panel says so.

## No coil filled in (5)

The maker's size is not one of the five pair coils, so the app now leaves the size blank and asks. It used to fill in a wrong one.

| Indoor | Outdoor | Was | Maker | Liquid / gas mm | Document | Page |
| --- | --- | --- | --- | --- | --- | --- |
| ARTG65LHTA | AOTG65LRLA | 3/8 x 3/4 | 1/2 x 1 | 12.7 / 25.4 | Fujitsu FGADUCTED09/23 | 27 |
| PEA-M200LAA | PUZ-ZM200YKA | 3/8 x 3/4 | 3/8 x 7/8 | 9.52 / 22.22 | Mitsubishi DUCTED_BRO_AUG_2026 | 31 |
| PEA-M250LAA | PUZ-ZM250YKA | 1/4 x 1/2 | 1/2 x 7/8 | 12.7 / 22.22 | Mitsubishi DUCTED_BRO_AUG_2026 | 31 |
| EVV19BS | CRV19BT | 3/8 x 3/4 | 3/8 x 7/8 | 9.52 / 22.22 | ActronAir 0525-137 Ver. 8 | 51 |
| LRE100 | LRC100 | 1/4 x 1/2 | 3/8 liquid; gas 5/8 or 3/4, not stated per model | 9.52 / ? | ActronAir UltraSlim 2 Technical Selection Data 9590-0023-01 Ver. 4 | 26-27 |

PEA-M200 and PEA-M250: Mitsubishi requires a 25.4 mm (1 in) gas line at 50 m or longer.

## Already right (49)

| Indoor | Outdoor | Was | Maker | Liquid / gas mm | Document | Page |
| --- | --- | --- | --- | --- | --- | --- |
| ASTH30KMTD | — | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Fujitsu Lifestyle Next web page | web |
| ASTH34KMTD | — | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Fujitsu Lifestyle Next web page | web |
| ASTH12KNCA | — | 1/4 x 3/8 | 1/4 x 3/8 | 6.35 / 9.52 | Fujitsu Comfort web page | web |
| ASTH14KNCA | — | 1/4 x 3/8 | 1/4 x 3/8 | 6.35 / 9.52 | Fujitsu Comfort web page | web |
| ASTH18KNTA | — | 1/4 x 1/2 | 1/4 x 1/2 | 6.35 / 12.7 | Fujitsu Comfort web page | web |
| ASTH22KNTA | — | 1/4 x 1/2 | 1/4 x 1/2 | 6.35 / 12.7 | Fujitsu Comfort web page | web |
| ASTH34KNTA | — | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Fujitsu Comfort web page | web |
| ARTG30LHTA | AOTG30LBTC | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Fujitsu General Assist (ARTG30-45LHTA manual) | web |
| FDYAN50AV1 | RZA50C2V1 | 1/4 x 1/2 | 1/4 x 1/2 | 6.35 / 12.7 | Daikin PCDUAU0126 | 26 |
| FDYAN60AV1 | RZA60C2V1 | 1/4 x 1/2 | 1/4 x 1/2 | 6.35 / 12.7 | Daikin PCDUAU0126 | 26 |
| FDYAN71AV1 | RZA71C2V1 | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 26 |
| FDYAN100AV1 | RZA100C2V1 | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 26 |
| FDYAN140AV1 | RZA140C2V1 | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 26 |
| FDYAN71AV1 | RZA71C2Y1 | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 27 |
| FDYAN100AV1 | RZA100C2Y1 | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 27 |
| FDYAN140AV1 | RZA140C2Y1 | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 27 |
| FDYA71AV19 | RZAS71C2V1 | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 24 |
| FDYA100AV19 | RZAS100C2V1 | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 24 |
| FDYA140AV19 | RZAS140C2V1 | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 24 |
| FDYA180AV1 | RZAS180DV1 | 3/8 x 3/4 | 3/8 x 3/4 | 9.52 / 19.05 | Daikin PCDUAU0126 | 24 |
| FDYA180AV1 | RZAS180DY1 | 3/8 x 3/4 | 3/8 x 3/4 | 9.52 / 19.05 | Daikin PCDUAU0126 | 25 |
| FDYA200AV1 | RZAS200DY1 | 3/8 x 3/4 | 3/8 x 3/4 | 9.52 / 19.05 | Daikin PCDUAU0126 | 25 |
| FBA71BVMA | RZAC71C2V1 | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 28 |
| FBA50BAVMA | RZAV50C2V1 | 1/4 x 1/2 | 1/4 x 1/2 | 6.35 / 12.7 | Daikin PCDUAU0126 | 28 |
| FBA60BAVMA | RZAV60C2V1 | 1/4 x 1/2 | 1/4 x 1/2 | 6.35 / 12.7 | Daikin PCDUAU0126 | 28 |
| FBA71BVMA | RZAV71C2V1 | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 28 |
| FBA100BVMA | RZAV100F2V1 | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 28 |
| FBA140BVMA | RZAV140F2V1 | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 28 |
| FBA71BVMA | RZAV71C2Y1 | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 29 |
| FBA100BVMA | RZAV100F2Y1 | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 29 |
| FBA140BVMA | RZAV140F2Y1 | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Daikin PCDUAU0126 | 29 |
| FDYBA25AV1 | RZAC25G2V1 | 1/4 x 3/8 | 1/4 x 3/8 | 6.35 / 9.52 | Daikin PCDUAU0126 | 30 |
| FDYBA35AV1 | RZAC35G2V1 | 1/4 x 3/8 | 1/4 x 3/8 | 6.35 / 9.52 | Daikin PCDUAU0126 | 30 |
| FDYBA50AV1 | RZAC50G2V1 | 1/4 x 1/2 | 1/4 x 1/2 | 6.35 / 12.7 | Daikin PCDUAU0126 | 30 |
| FDYBA60AV1 | RZAC60G2V1 | 1/4 x 1/2 | 1/4 x 1/2 | 6.35 / 12.7 | Daikin PCDUAU0126 | 30 |
| PEAD-M50JAAD | SUZ-M50VAD2-A | 1/4 x 1/2 | 1/4 x 1/2 | 6.35 / 12.7 | Mitsubishi DUCTED_BRO_AUG_2026 | 26 |
| PEAD-M71JAAD | SUZ-M71VAD2-A / PUZ-ZM71VHA2-A | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Mitsubishi DUCTED_BRO_AUG_2026 | 26 |
| PEAD-M100JAAD | PUZ-M100VKA2 / PUZ-ZM100 | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Mitsubishi DUCTED_BRO_AUG_2026 | 26 |
| PEAD-M125JAAD | PUZ-M125VKA2 / PUZ-ZM125 | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Mitsubishi DUCTED_BRO_AUG_2026 | 26 |
| PEAD-M140JAAD | PUZ-M140VKA2 / PUZ-ZM140 | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Mitsubishi DUCTED_BRO_AUG_2026 | 26 |
| PEA-M100GAA | PUZ-M / PUZ-ZM (any listed) | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Mitsubishi DUCTED_BRO_AUG_2026 | 28 |
| PEA-M100HAA | PUZ-M / PUZ-ZM (any listed) | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Mitsubishi DUCTED_BRO_AUG_2026 | 29 |
| PEA-M125GAA | PUZ-M / PUZ-ZM (any listed) | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Mitsubishi DUCTED_BRO_AUG_2026 | 28 |
| PEA-M125HAA | PUZ-M / PUZ-ZM (any listed) | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Mitsubishi DUCTED_BRO_AUG_2026 | 29 |
| PEA-M140GAA | PUZ-M / PUZ-ZM (any listed) | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Mitsubishi DUCTED_BRO_AUG_2026 | 28 |
| PEA-M140HAA | PUZ-M / PUZ-ZM (any listed) | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Mitsubishi DUCTED_BRO_AUG_2026 | 30 |
| PEA-M100GAA | PUZ-ZM100YKA3-A | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Mitsubishi DUCTED_BRO_AUG_2026 | 28 |
| PEA-M140GAA | PUZ-ZM140YKA2-A | 3/8 x 5/8 | 3/8 x 5/8 | 9.52 / 15.88 | Mitsubishi DUCTED_BRO_AUG_2026 | 28 |
| PEA-M180LAA | PUZ-ZM180YKA | 3/8 x 3/4 | 3/8 x 3/4 | 9.52 / 19.05 | Mitsubishi DUCTED_BRO_AUG_2026 | 31 |

## Model names to know

- The app's "PEA-M…YGAA / YHAA / YLAA" names are not Mitsubishi indoor codes. Mitsubishi lists PEA-M…GAA / HAA / LAA with a three-phase PUZ-ZM…YKA outdoor unit. Every outdoor unit listed for each indoor unit takes the same pipe, so the size holds.
- Left unchecked because the code does not match the maker's: SEZ-M…DA3 (Mitsubishi lists SEZ-M…DA(L); its SEZ-M60 is 1/4 x 5/8, the app has 1/4 x 1/2), ARTG72LATU and ARTG90LATU (Fujitsu lists ARTC72/90LATU at 1/2 x 1), Actron CRV210T and CRV240T.
- Not found in any maker document: Daikin underfloor FDYUA / FDYUAN, and Actron UltraSlim gas sizes model by model.

---

# 18 December 2026, evening: Mitsubishi MSZ-AP

Read from Mitsubishi Electric Australia's MSZ-AP product page, Specifications tab, rows "Piping: Diameter [Liquid/Gas]" and "Max. Length/Height", for MSZ-AP…VGKD2 with MUZ-AP…VGD2. Now 125 of 233 models are checked, 51 are corrected, 5 have no coil filled in, and 107 are still unchecked and flagged, exactly as on `main`.

| Indoor | Outdoor | Was | Maker | Liquid / gas mm | Limits |
| --- | --- | --- | --- | --- | --- |
| MSZ-AP42VGKD2 | MUZ-AP42VGD2 | 1/4 x 1/2 | 1/4 x 3/8 | 6.35 / 9.52 | 20 m / 12 m |
| MSZ-AP60VGKD2 | MUZ-AP60VGD2 | 1/4 x 5/8 | 1/4 x 1/2 | 6.35 / 12.70 | 30 m / 15 m |
| MSZ-AP71VGKD2 | MUZ-AP71VGD2 | 3/8 x 5/8 | 1/4 x 1/2 | 6.35 / 12.70 | 30 m / 15 m |
| MSZ-AP80VGKD2 | MUZ-AP80VGD2 | 3/8 x 5/8 | 1/4 x 1/2 | 6.35 / 12.70 | 30 m / 15 m |

Already right: MSZ-AP25 and 35 (1/4 x 3/8, 20 m / 12 m) and MSZ-AP50 (1/4 x 1/2, 20 m / 12 m). MSZ-AP20VGD2 is not on the maker's page and stays unchecked.

Lifestyle ASTH22, 24, 30 and 34 KMTD now cite the Lifestyle Range brochure, page 11 (read from the page), instead of the web page. Their sizes are unchanged.
