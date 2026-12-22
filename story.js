// Визуальная новелла «Академия волшебства» — сценарий для движка vn-vertical-engine.
// Редакция с дополнительными эпизодами.

window.STORY_TEXT = `

[meta]
title = "Академия волшебства"
projectId = akademiya-volshebstva-kgu22
startScene = intro
lang = ru
mode = debug
engine.gameSandbox = strict
transition = fade
transitionMs = 450
aboutEnabled = true
aboutTitle = "О проекте"
aboutText = "Визуальная новелла «Академия волшебства».[br][br]Курсовая работа по дисциплине «Компьютерная графика», КГУ, 2026.[br]Авторы: Мумина Маргарита Александровна, Малкова Анастасия Ивановна (группа 25-ИМбо-3).[br]Руководитель: старший преподаватель Барило Илья Иванович.[br][br]Иллюстрации созданы с помощью нейросети ChatGPT."

[audio]
academy file=assets/extra/main.ogg volume=0.85
waltz file=assets/extra/ball.ogg volume=0.85
[bg]
race file=assets/extra/race.webp scroll=center
journals file=assets/extra/journals.png scroll=center
agataSketch file=assets/extra/agataSketch.png scroll=0.66
escapeMap file=assets/extra/escapeMap.png scroll=right
friends file=assets/extra/trio.webp scroll=center
blackframe file=assets/extra/gallery.webp scroll=0.90
bg90_art file=assets/backgrounds/bg90-art.png scroll
bg89_art file=assets/backgrounds/bg89-art.png scroll
bg88_art file=assets/backgrounds/bg88-art.png scroll
bg87_art file=assets/backgrounds/bg87-art.png scroll
bg86_art file=assets/backgrounds/bg86-art.png scroll
bg85_art file=assets/backgrounds/bg85-art.png scroll
bg84_art file=assets/backgrounds/bg84-art.png scroll
bg83_art file=assets/backgrounds/bg83-art.png scroll
bg82_art file=assets/backgrounds/bg82-art.png scroll
bg81_art file=assets/backgrounds/bg81-art.png scroll
bg79_art file=assets/backgrounds/bg79-art.png scroll
bg78_art file=assets/backgrounds/bg78-art.png scroll
bg77_art file=assets/backgrounds/bg77-art.png scroll
bg76_art file=assets/backgrounds/bg76-art.png scroll
bg75_art file=assets/backgrounds/bg75-art.png scroll
bg73_art file=assets/backgrounds/bg73-art.png scroll
bg72_art file=assets/backgrounds/bg72-art.png scroll
bg71_art file=assets/backgrounds/bg71-art.png scroll
bg70_art file=assets/backgrounds/bg70-art.png scroll
bg69_art file=assets/backgrounds/bg69-art.png scroll
bg68_art file=assets/backgrounds/bg68-art.png scroll
bg66_art file=assets/backgrounds/bg66-art.png scroll
bg65_art file=assets/backgrounds/bg65-art.png scroll
bg64_art file=assets/backgrounds/bg64-art.png scroll
bg28_art file=assets/backgrounds/bg28-art.png scroll
bg21_art file=assets/backgrounds/bg21-art.png scroll
bg19_art file=assets/backgrounds/bg19-art.png scroll
bg19_art_left file=assets/angles/bg19_art_left.png scroll
bg09_art file=assets/backgrounds/bg09-art.png scroll
bg91_cellar file=assets/backgrounds/bg91-cellar.png scroll
bg91_cellar_left file=assets/angles/bg91_cellar_left.png scroll
bg91_cellar_right file=assets/angles/bg91_cellar_right.png scroll
bg92_winter_hall file=assets/backgrounds/bg92-winter-hall.png scroll
bg92_winter_hall_left file=assets/angles/bg92_winter_hall_left.png scroll
bg92_winter_hall_right file=assets/angles/bg92_winter_hall_right.png scroll
bg01_komnata_evy file=assets/backgrounds/bg01-komnata-evy.webp scroll
bg01_komnata_evy_left file=assets/angles/bg01_komnata_evy_left.webp scroll
bg01_komnata_evy_right file=assets/angles/bg01_komnata_evy_right.webp scroll
bg02_ulitsa_gorodka file=assets/backgrounds/bg02-ulitsa-gorodka.webp scroll
bg02_ulitsa_gorodka_left file=assets/angles/bg02_ulitsa_gorodka_left.webp scroll
bg02_ulitsa_gorodka_right file=assets/angles/bg02_ulitsa_gorodka_right.webp scroll
bg03_paluba_albatrosa file=assets/backgrounds/bg03-paluba-albatrosa.webp scroll
bg03_paluba_albatrosa_left file=assets/angles/bg03_paluba_albatrosa_left.webp scroll
bg03_paluba_albatrosa_right file=assets/angles/bg03_paluba_albatrosa_right.webp scroll
bg04_kayuta file=assets/backgrounds/bg04-kayuta.webp scroll
bg04_kayuta_left file=assets/angles/bg04_kayuta_left.webp scroll
bg04_kayuta_right file=assets/angles/bg04_kayuta_right.webp scroll
bg05_vid_na_akademiyu file=assets/backgrounds/bg05-vid-na-akademiyu.webp scroll
bg05_vid_na_akademiyu_left file=assets/angles/bg05_vid_na_akademiyu_left.webp scroll
bg05_vid_na_akademiyu_right file=assets/angles/bg05_vid_na_akademiyu_right.webp scroll
bg06_vorota file=assets/backgrounds/bg06-vorota.webp scroll
bg06_vorota_left file=assets/angles/bg06_vorota_left.webp scroll
bg07_zal_tysyachi_svechey file=assets/backgrounds/bg07-zal-tysyachi-svechey.webp scroll
bg07_zal_tysyachi_svechey_left file=assets/angles/bg07_zal_tysyachi_svechey_left.webp scroll
bg07_zal_tysyachi_svechey_right file=assets/angles/bg07_zal_tysyachi_svechey_right.webp scroll
bg08_zal_bal file=assets/backgrounds/bg08-zal-bal.webp scroll
bg08_zal_bal_left file=assets/angles/bg08_zal_bal_left.webp scroll
bg08_zal_bal_right file=assets/angles/bg08_zal_bal_right.webp scroll
bg10_labirint_lestnits file=assets/backgrounds/bg10-labirint-lestnits.webp scroll
bg10_labirint_lestnits_left file=assets/angles/bg10_labirint_lestnits_left.webp scroll
bg10_labirint_lestnits_right file=assets/angles/bg10_labirint_lestnits_right.webp scroll
bg11_koridor_noch file=assets/backgrounds/bg11-koridor-noch.webp scroll
bg11_koridor_noch_left file=assets/angles/bg11_koridor_noch_left.webp scroll
bg11_koridor_noch_right file=assets/angles/bg11_koridor_noch_right.webp scroll
bg12_galereya_portretov file=assets/backgrounds/bg12-galereya-portretov.webp scroll
bg12_galereya_portretov_left file=assets/angles/bg12_galereya_portretov_left.webp scroll
bg12_galereya_portretov_right file=assets/angles/bg12_galereya_portretov_right.webp scroll
bg13_gostinaya_rassveta file=assets/backgrounds/bg13-gostinaya-rassveta.webp scroll
bg13_gostinaya_rassveta_left file=assets/angles/bg13_gostinaya_rassveta_left.webp scroll
bg13_gostinaya_rassveta_right file=assets/angles/bg13_gostinaya_rassveta_right.webp scroll
bg14_spalnya_devochek file=assets/backgrounds/bg14-spalnya-devochek.webp scroll
bg14_spalnya_devochek_left file=assets/angles/bg14_spalnya_devochek_left.webp scroll
bg14_spalnya_devochek_right file=assets/angles/bg14_spalnya_devochek_right.webp scroll
bg15_kabinet_svetloy_magii file=assets/backgrounds/bg15-kabinet-svetloy-magii.webp scroll
bg15_kabinet_svetloy_magii_left file=assets/angles/bg15_kabinet_svetloy_magii_left.webp scroll
bg15_kabinet_svetloy_magii_right file=assets/angles/bg15_kabinet_svetloy_magii_right.webp scroll
bg16_klass_zelevareniya file=assets/backgrounds/bg16-klass-zelevareniya.webp scroll
bg16_klass_zelevareniya_left file=assets/angles/bg16_klass_zelevareniya_left.webp scroll
bg16_klass_zelevareniya_right file=assets/angles/bg16_klass_zelevareniya_right.webp scroll
bg17_kladovaya_moroka file=assets/backgrounds/bg17-kladovaya-moroka.webp scroll
bg17_kladovaya_moroka_left file=assets/angles/bg17_kladovaya_moroka_left.webp scroll
bg18_klass_artefaktoriki file=assets/backgrounds/bg18-klass-artefaktoriki.webp scroll
bg18_klass_artefaktoriki_left file=assets/angles/bg18_klass_artefaktoriki_left.webp scroll
bg18_klass_artefaktoriki_right file=assets/angles/bg18_klass_artefaktoriki_right.webp scroll
bg20_oranzhereya file=assets/backgrounds/bg20-oranzhereya.webp scroll
bg20_oranzhereya_left file=assets/angles/bg20_oranzhereya_left.webp scroll
bg20_oranzhereya_right file=assets/angles/bg20_oranzhereya_right.webp scroll
bg22_sovinaya_bashnya file=assets/backgrounds/bg22-sovinaya-bashnya.webp scroll
bg22_sovinaya_bashnya_left file=assets/angles/bg22_sovinaya_bashnya_left.webp scroll
bg22_sovinaya_bashnya_right file=assets/angles/bg22_sovinaya_bashnya_right.webp scroll
bg23_biblioteka file=assets/backgrounds/bg23-biblioteka.webp scroll
bg23_biblioteka_left file=assets/angles/bg23_biblioteka_left.webp scroll
bg23_biblioteka_right file=assets/angles/bg23_biblioteka_right.webp scroll
bg24_zapretnaya_sektsiya file=assets/backgrounds/bg24-zapretnaya-sektsiya.webp scroll
bg24_zapretnaya_sektsiya_left file=assets/angles/bg24_zapretnaya_sektsiya_left.webp scroll
bg24_zapretnaya_sektsiya_right file=assets/angles/bg24_zapretnaya_sektsiya_right.webp scroll
bg25_kabinet_rektora file=assets/backgrounds/bg25-kabinet-rektora.webp scroll
bg25_kabinet_rektora_left file=assets/angles/bg25_kabinet_rektora_left.webp scroll
bg25_kabinet_rektora_right file=assets/angles/bg25_kabinet_rektora_right.webp scroll
bg26_kabinet_seleny file=assets/backgrounds/bg26-kabinet-seleny.webp scroll
bg26_kabinet_seleny_left file=assets/angles/bg26_kabinet_seleny_left.webp scroll
bg26_kabinet_seleny_right file=assets/angles/bg26_kabinet_seleny_right.webp scroll
bg27_bolnichnoe_krylo file=assets/backgrounds/bg27-bolnichnoe-krylo.webp scroll
bg27_bolnichnoe_krylo_left file=assets/angles/bg27_bolnichnoe_krylo_left.webp scroll
bg27_bolnichnoe_krylo_right file=assets/angles/bg27_bolnichnoe_krylo_right.webp scroll
bg29_dvor_zima file=assets/backgrounds/bg29-dvor-zima.webp scroll
bg29_dvor_zima_left file=assets/angles/bg29_dvor_zima_left.webp scroll
bg29_dvor_zima_right file=assets/angles/bg29_dvor_zima_right.webp scroll
bg30_dvor_vesna file=assets/backgrounds/bg30-dvor-vesna.webp scroll
bg30_dvor_vesna_left file=assets/angles/bg30_dvor_vesna_left.webp scroll
bg30_dvor_vesna_right file=assets/angles/bg30_dvor_vesna_right.webp scroll
bg31_pole_aerobola file=assets/backgrounds/bg31-pole-aerobola.webp scroll
bg31_pole_aerobola_left file=assets/angles/bg31_pole_aerobola_left.webp scroll
bg32_tribuny file=assets/backgrounds/bg32-tribuny.webp scroll
bg32_tribuny_left file=assets/angles/bg32_tribuny_left.webp scroll
bg32_tribuny_right file=assets/angles/bg32_tribuny_right.webp scroll
bg33_hizhina_snaruzhi file=assets/backgrounds/bg33-hizhina-snaruzhi.webp scroll
bg33_hizhina_snaruzhi_left file=assets/angles/bg33_hizhina_snaruzhi_left.webp scroll
bg33_hizhina_snaruzhi_right file=assets/angles/bg33_hizhina_snaruzhi_right.webp scroll
bg34_hizhina_vnutri file=assets/backgrounds/bg34-hizhina-vnutri.webp scroll
bg34_hizhina_vnutri_left file=assets/angles/bg34_hizhina_vnutri_left.webp scroll
bg34_hizhina_vnutri_right file=assets/angles/bg34_hizhina_vnutri_right.webp scroll
bg35_opushka_lesa file=assets/backgrounds/bg35-opushka-lesa.webp scroll
bg35_opushka_lesa_left file=assets/angles/bg35_opushka_lesa_left.webp scroll
bg35_opushka_lesa_right file=assets/angles/bg35_opushka_lesa_right.webp scroll
bg36_lunnyy_les file=assets/backgrounds/bg36-lunnyy-les.webp scroll
bg36_lunnyy_les_left file=assets/angles/bg36_lunnyy_les_left.webp scroll
bg36_lunnyy_les_right file=assets/angles/bg36_lunnyy_les_right.webp scroll
bg37_polyana_dereva file=assets/backgrounds/bg37-polyana-dereva.webp scroll
bg37_polyana_dereva_left file=assets/angles/bg37_polyana_dereva_left.webp scroll
bg37_polyana_dereva_right file=assets/angles/bg37_polyana_dereva_right.webp scroll
bg38_bereg_ozera file=assets/backgrounds/bg38-bereg-ozera.webp scroll
bg38_bereg_ozera_left file=assets/angles/bg38_bereg_ozera_left.webp scroll
bg38_bereg_ozera_right file=assets/angles/bg38_bereg_ozera_right.webp scroll
bg39_zimniy_sad file=assets/backgrounds/bg39-zimniy-sad.webp scroll
bg39_zimniy_sad_left file=assets/angles/bg39_zimniy_sad_left.webp scroll
bg40_dom_avrory file=assets/backgrounds/bg40-dom-avrory.webp scroll
bg40_dom_avrory_left file=assets/angles/bg40_dom_avrory_left.webp scroll
bg40_dom_avrory_right file=assets/angles/bg40_dom_avrory_right.webp scroll
bg41_galereya_osnovateley file=assets/extra/gallery.webp scroll
bg41_galereya_osnovateley_left file=assets/angles/bg41_galereya_osnovateley_left.webp scroll
bg42_vhod_v_podzemele file=assets/backgrounds/bg42-vhod-v-podzemele.webp scroll
bg42_vhod_v_podzemele_left file=assets/angles/bg42_vhod_v_podzemele_left.webp scroll
bg42_vhod_v_podzemele_right file=assets/angles/bg42_vhod_v_podzemele_right.webp scroll
bg43_dver_osnovateley file=assets/backgrounds/bg43-dver-osnovateley.webp scroll
bg43_dver_osnovateley_left file=assets/angles/bg43_dver_osnovateley_left.webp scroll
bg43_dver_osnovateley_right file=assets/angles/bg43_dver_osnovateley_right.webp scroll
bg44_zerkalnyy_zal file=assets/backgrounds/bg44-zerkalnyy-zal.webp scroll
bg44_zerkalnyy_zal_left file=assets/angles/bg44_zerkalnyy_zal_left.webp scroll
bg44_zerkalnyy_zal_right file=assets/angles/bg44_zerkalnyy_zal_right.webp scroll
bg45_zal_sozvezdiy file=assets/backgrounds/bg45-zal-sozvezdiy.webp scroll
bg45_zal_sozvezdiy_left file=assets/angles/bg45_zal_sozvezdiy_left.webp scroll
bg45_zal_sozvezdiy_right file=assets/angles/bg45_zal_sozvezdiy_right.webp scroll
bg46_zal_serdtsa_tusklyy file=assets/backgrounds/bg46-zal-serdtsa-tusklyy.webp scroll
bg46_zal_serdtsa_tusklyy_left file=assets/angles/bg46_zal_serdtsa_tusklyy_left.webp scroll
bg46_zal_serdtsa_tusklyy_right file=assets/angles/bg46_zal_serdtsa_tusklyy_right.webp scroll
bg47_zal_zvezdnogo_serdtsa file=assets/backgrounds/bg47-zal-zvezdnogo-serdtsa.webp scroll
bg47_zal_zvezdnogo_serdtsa_left file=assets/angles/bg47_zal_zvezdnogo_serdtsa_left.webp scroll
bg47_zal_zvezdnogo_serdtsa_right file=assets/angles/bg47_zal_zvezdnogo_serdtsa_right.webp scroll
bg48_spyaschaya_akademiya file=assets/backgrounds/bg48-spyaschaya-akademiya.webp scroll
bg49_prazdnichnyy_pir file=assets/backgrounds/bg49-prazdnichnyy-pir.webp scroll
bg49_prazdnichnyy_pir_left file=assets/angles/bg49_prazdnichnyy_pir_left.webp scroll
bg49_prazdnichnyy_pir_right file=assets/angles/bg49_prazdnichnyy_pir_right.webp scroll
bg50_otezd file=assets/backgrounds/bg50-otezd.webp scroll
bg50_otezd_left file=assets/angles/bg50_otezd_left.webp scroll
bg50_otezd_right file=assets/angles/bg50_otezd_right.webp scroll
bg51_lyumen_s_konvertom file=assets/backgrounds/bg51-lyumen-s-konvertom.webp scroll
bg52_pismo_akademii file=assets/backgrounds/bg52-pismo-akademii.webp scroll
bg53_zvezdnaya_sfera file=assets/backgrounds/bg53-zvezdnaya-sfera.webp scroll
bg54_kamen_pyati_zvezd file=assets/backgrounds/bg54-kamen-pyati-zvezd.webp scroll
bg55_braslet_seleny file=assets/backgrounds/bg55-braslet-seleny.webp scroll
bg56_dnevnik_zari file=assets/backgrounds/bg56-dnevnik-zari.webp scroll
bg57_portret_zarya file=assets/backgrounds/bg57-portret-zarya.webp scroll
bg58_portret_polnoch file=assets/backgrounds/bg58-portret-polnoch.webp scroll
bg59_portret_noks file=assets/backgrounds/bg59-portret-noks.webp scroll
bg60_lili_risunok file=assets/backgrounds/bg60-lili-risunok.webp scroll
bg63_pero_lyumena file=assets/backgrounds/bg63-pero-lyumena.webp scroll

[char]
eva file=assets/characters/eva-neutral.webp name="Эва" color=#1F6FB2
eva emotion=happy file=assets/characters/eva-happy.webp
eva emotion=light file=assets/characters/eva-light.webp
eva emotion=neutral file=assets/characters/eva-neutral.webp
eva emotion=sad file=assets/characters/eva-sad.webp
eva emotion=scared file=assets/characters/eva-scared.webp
eva emotion=serious file=assets/characters/eva-serious.webp
eva emotion=shy file=assets/characters/eva-shy.webp
eva emotion=surprised file=assets/characters/eva-surprised.webp
avrora file=assets/characters/avrora-neutral.webp name="Аврора" color=#D2601A
avrora emotion=angry file=assets/characters/avrora-angry.webp
avrora emotion=laugh file=assets/characters/avrora-laugh.webp
avrora emotion=neutral file=assets/characters/avrora-neutral.webp
avrora emotion=sad file=assets/characters/avrora-sad.webp
avrora emotion=surprised file=assets/characters/avrora-surprised.webp
alarih file=assets/characters/alarih-neutral.webp name="Аларих" color=#7A4A1E
alarih emotion=neutral file=assets/characters/alarih-neutral.webp
alarih emotion=serious file=assets/characters/alarih-serious.webp
alarih emotion=shy file=assets/characters/alarih-shy.webp
alarih emotion=smile file=assets/characters/alarih-smile.webp
alarih emotion=worried file=assets/characters/alarih-worried.webp
lumen file=assets/characters/lumen-neutral.webp name="Люмен" color=#B8860B
lumen emotion=glow file=assets/characters/lumen-glow.webp
lumen emotion=neutral file=assets/characters/lumen-neutral.webp
orion file=assets/characters/orion-neutral.webp name="Орион" color=#303F9F
orion emotion=neutral file=assets/characters/orion-neutral.webp
orion emotion=serious file=assets/characters/orion-serious.webp
orion emotion=surprised file=assets/characters/orion-surprised.webp
lira file=assets/characters/lira-neutral.webp name="Лира" color=#9C7A00
lira emotion=neutral file=assets/characters/lira-neutral.webp
lira emotion=smile file=assets/characters/lira-smile.webp
lira emotion=surprised file=assets/characters/lira-surprised.webp
morok file=assets/characters/morok-neutral.webp name="Морок" color=#2E7D32
morok emotion=neutral file=assets/characters/morok-neutral.webp
morok emotion=smile file=assets/characters/morok-smile.webp
morok emotion=strict file=assets/characters/morok-strict.webp
morok emotion=surprised file=assets/characters/morok-surprised.webp
bor file=assets/characters/bor-neutral.webp name="Бор" color=#8D5524
bor emotion=neutral file=assets/characters/bor-neutral.webp
bor emotion=worried file=assets/characters/bor-worried.webp
pero file=assets/characters/pero-neutral.webp name="Мадам Квилл" color=#6A1B9A
pero emotion=neutral file=assets/characters/pero-neutral.webp
pero emotion=smile file=assets/characters/pero-smile.webp
lili file=assets/characters/lili-neutral.webp name="Мия" color=#558B2F
lili emotion=happy file=assets/characters/lili-happy.webp
lili emotion=neutral file=assets/characters/lili-neutral.webp
lili emotion=scared file=assets/characters/lili-scared.webp
selena file=assets/characters/selena-neutral.webp name="Селена" color=#7B1FA2
selena emotion=angry file=assets/characters/selena-angry.webp
selena emotion=cold file=assets/characters/selena-cold.webp
selena emotion=neutral file=assets/characters/selena-neutral.webp
selena emotion=tears file=assets/characters/selena-tears.webp
voron file=assets/characters/voron-neutral.webp name="Ворон" color=#37474F
voron emotion=angry file=assets/characters/voron-angry.webp
voron emotion=lost file=assets/characters/voron-lost.webp
voron emotion=neutral file=assets/characters/voron-neutral.webp
voron emotion=smile file=assets/characters/voron-smile.webp
mama file=assets/characters/mama-neutral.webp name="Мама" color=#C2185B
mama emotion=neutral file=assets/characters/mama-neutral.webp
mama emotion=tears file=assets/characters/mama-tears.webp
agata file=assets/characters/agata-neutral.webp name="Агата" color=#AD1457
agata emotion=neutral file=assets/characters/agata-neutral.webp
iskra file=assets/characters/iskra-neutral.webp name="Искра" color=#90A4AE
iskra emotion=neutral file=assets/characters/iskra-neutral.webp

alarih emotion=road_neutral file=assets/extra/road-alarih-neutral.webp
alarih emotion=road_serious file=assets/extra/road-alarih-serious.webp
alarih emotion=road_smile file=assets/extra/road-alarih-smile.webp
avrora emotion=road_angry file=assets/extra/road-avrora-angry.webp
avrora emotion=road_laugh file=assets/extra/road-avrora-laugh.webp
avrora emotion=road_neutral file=assets/extra/road-avrora-neutral.webp
avrora emotion=snow_laugh file=assets/extra/snow-avrora-laugh.webp
eva emotion=road_happy file=assets/extra/road-eva-happy.webp
eva emotion=road_light file=assets/extra/road-eva-light.webp
eva emotion=road_neutral file=assets/extra/road-eva-neutral.webp
eva emotion=road_sad file=assets/extra/road-eva-sad.webp
eva emotion=road_scared file=assets/extra/road-eva-scared.webp
eva emotion=road_serious file=assets/extra/road-eva-serious.webp
eva emotion=road_shy file=assets/extra/road-eva-shy.webp
eva emotion=road_surprised file=assets/extra/road-eva-surprised.webp
eva emotion=snow_happy file=assets/extra/snow-eva-happy.webp
eva emotion=snow_sad file=assets/extra/snow-eva-sad.webp
eva emotion=snow_scared file=assets/extra/snow-eva-scared.webp
voron emotion=road_angry file=assets/extra/road-voron-angry.webp
voron emotion=road_neutral file=assets/extra/road-voron-neutral.webp

[var]
x_blocked = 0
x_cause = 0
x_checked = 0
x_debt = 0
x_distrust = 0
x_doubt = 0
x_dust = 0
x_echo = 0
x_empty = 0
iskra_here = 0
x_five = 0
x_frame = 0
x_glory = 0
x_history = 0
x_honest = 0
x_hunger = 0
x_key = 0
x_lake = 0
x_leaf = 0
x_legend = 0
x_lost = 0
x_memory = 0
x_mother = 0
x_motive = 0
x_nox = 0
x_peace = 0
x_planned = 0
x_point = 0
x_print = 0
x_reflection = 0
x_refusal = 0
x_resist = 0
x_ribbon = 0
x_safe = 0
x_selfless = 0
x_slip = 0
x_suspect = 0
x_trust = 0
x_voice = 0
x_watch = 0
x_witness = 0
zn = 30
dr = 30
keys = 0
remarks = 0
seed = 4242
f_seal = 0
f_bor = 0
f_thread = 0
f_truth = 0
f_route = 0
f_talk = 0
f_ink = 0
roll = 0
chance = 0
need = 0
bonus = 0
mx = 0
charm = 0
potion_clear = 0
potion_star = 0
f_textbook = 0
f_observatory = 0
f_selena_watch = 0
f_voron_conflict = 0
f_m5a = 0
f_dungeon = 0
f_morok_step = 0
f_chronicles = 0
f_note5 = 0
f_iskra = 0
f_owl_hint = 0
f_selena_susp = 0
f_lumen = 0
f_voron_susp = 0
f_sprout = 0
f_voron_enemy = 0
f_amulet_track = 0
f_amulet_bait = 0
f_selena_exposed = 0
f_selena_cold = 0
f_diary_selena = 0
f_diary_lira = 0
f_hint = 0
f_letter = 0
f_map = 0
f_morok_trust = 0
f_morok_part = 0
f_date = 0
f_voron_ally = 0
f_voron_with = 0
f_selena_ahead = 0
f_pass = 0
k1 = 0
k2 = 0
k3 = 0
k4 = 0
k5 = 0
k4_ok = 0
alarich_off = 0
aurora_off = 0
with_friends = 1
ritual = 0
letter_given = 0
teachers_here = 0
seen_father = 0
l5a = 0
l5b = 0
l5c = 0
l6a = 0
l6b = 0
l6c = 0
l7b = 0
l13a = 0
l13b = 0
l13c = 0
l14a = 0
l14b = 0
l14c = 0
l15b = 0
l16a = 0
l16b = 0
l16c = 0
l17a = 0
l24a = 0
l24b = 0
l24c = 0
l25a = 0
l25c = 0
l26c = 0

[scene]


scene intro
set x_blocked = 0
set x_cause = 0
set x_checked = 0
set x_debt = 0
set x_distrust = 0
set x_doubt = 0
set x_dust = 0
set x_echo = 0
set x_empty = 0
set iskra_here = 0
set x_five = 0
set x_frame = 0
set x_glory = 0
set x_history = 0
set x_honest = 0
set x_hunger = 0
set x_key = 0
set x_lake = 0
set x_leaf = 0
set x_legend = 0
set x_lost = 0
set x_memory = 0
set x_mother = 0
set x_motive = 0
set x_nox = 0
set x_peace = 0
set x_planned = 0
set x_point = 0
set x_print = 0
set x_reflection = 0
set x_refusal = 0
set x_resist = 0
set x_ribbon = 0
set x_safe = 0
set x_selfless = 0
set x_slip = 0
set x_suspect = 0
set x_trust = 0
set x_voice = 0
set x_watch = 0
set x_witness = 0
set zn = 30
set dr = 30
set keys = 0
set remarks = 0
set seed = 4242
set f_seal = 0
set f_bor = 0
set f_thread = 0
set f_truth = 0
set f_route = 0
set f_talk = 0
set f_ink = 0
set roll = 0
set chance = 0
set need = 0
set bonus = 0
set mx = 0
set charm = 0
set potion_clear = 0
set potion_star = 0
set f_textbook = 0
set f_observatory = 0
set f_selena_watch = 0
set f_voron_conflict = 0
set f_m5a = 0
set f_dungeon = 0
set f_morok_step = 0
set f_chronicles = 0
set f_note5 = 0
set f_iskra = 0
set f_owl_hint = 0
set f_selena_susp = 0
set f_lumen = 0
set f_voron_susp = 0
set f_sprout = 0
set f_voron_enemy = 0
set f_amulet_track = 0
set f_amulet_bait = 0
set f_selena_exposed = 0
set f_selena_cold = 0
set f_diary_selena = 0
set f_diary_lira = 0
set f_hint = 0
set f_letter = 0
set f_map = 0
set f_morok_trust = 0
set f_morok_part = 0
set f_date = 0
set f_voron_ally = 0
set f_voron_with = 0
set f_selena_ahead = 0
set f_pass = 0
set k1 = 0
set k2 = 0
set k3 = 0
set k4 = 0
set k5 = 0
set k4_ok = 0
set alarich_off = 0
set aurora_off = 0
set with_friends = 1
set ritual = 0
set letter_given = 0
set teachers_here = 0
set seen_father = 0
set l5a = 0
set l5b = 0
set l5c = 0
set l6a = 0
set l6b = 0
set l6c = 0
set l7b = 0
set l13a = 0
set l13b = 0
set l13c = 0
set l14a = 0
set l14b = 0
set l14c = 0
set l15b = 0
set l16a = 0
set l16b = 0
set l16c = 0
set l17a = 0
set l24a = 0
set l24b = 0
set l24c = 0
set l25a = 0
set l25c = 0
set l26c = 0
music academy loop
bg bg01_komnata_evy
hide all
"📍 Комната Эвы в Вересковом Доле, поздний вечер"
bg bg01_komnata_evy_left scroll=0.476 transition=fade transitionMs=650
show eva road_neutral
"На столе горит свеча. Эва сидит на кровати, поджав ноги, и листает потрёпанный учебник «Основы светлой магии». Внизу на кухне звенит посуда."
show eva road_shy
eva: "Мам, ты ещё не спишь? Расскажи ещё раз про звезду."
bg bg01_komnata_evy_right scroll=0.524 transition=fade transitionMs=650
show mama neutral
"На пороге появляется мама с чашкой тёплого молока."
mama: "Опять? Ты же её наизусть знаешь."
bg bg01_komnata_evy_left scroll=0.476 transition=fade transitionMs=650
show eva road_happy
eva: "Знаю. Но когда рассказываешь ты, она звучит по-настоящему."
"Мама садится на край кровати и ставит чашку на подоконник."
bg bg01_komnata_evy_right scroll=0.524 transition=fade transitionMs=650
show mama neutral
mama: "Давным-давно, когда люди ещё не умели держать магию в руках, с неба упала звезда. Она упала на скалу над озером Тихой Луны — и не погасла."
mama: "С тех пор каждый, кто рождается в нашем мире, получает искру её света. У кого-то это огонь, у кого-то голос растений, у тебя — свет."
bg bg01_komnata_evy_left scroll=0.476 transition=fade transitionMs=650
show eva road_neutral
eva: "А потом пришли основатели."
bg bg01_komnata_evy_right scroll=0.524 transition=fade transitionMs=650
show mama neutral
mama: "Да. Четверо великих магов построили вокруг звезды замок, чтобы учить детей обращаться с даром. Без учёбы дар как пожар без очага — то согреет, то обожжёт."
mama: "В память о них в замке четыре дома. Бабушка рассказывала, что в день распределения их основатели появляются в Звёздной сфере."
bg bg01_komnata_evy_left scroll=0.476 transition=fade transitionMs=650
show eva road_surprised
eva: "Прямо как живые?"
bg bg01_komnata_evy_right scroll=0.524 transition=fade transitionMs=650
show mama neutral
mama: "Скорее как отражения в воде. Стоит моргнуть, и они исчезают."





bg bg01_komnata_evy_left scroll=0.476 transition=fade transitionMs=650
show eva road_neutral
eva: "И раз в сто лет бывает Ночь звездопада…"
bg bg01_komnata_evy_right scroll=0.524 transition=fade transitionMs=650
show mama neutral
mama: "…когда в замке «что-то просыпается». Это уже сказки, солнышко. Спи."
"Мама поправляет одеяло и оставляет свечу на столе. Эва пытается дочитать ещё одну страницу, но буквы уже расплываются."
bg bg01_komnata_evy_left scroll=0.476 transition=fade transitionMs=650
show eva road_neutral
eva: "Спокойной ночи, мам."
goto m01

scene m01
bg bg01_komnata_evy
hide all
"📍 Комната Эвы в Вересковом Доле, утро"
"Солнце пробивается сквозь занавески. Эва спит, уткнувшись в раскрытый учебник."
"Тук. Тук-тук. Кто-то настойчиво стучит в окно."
bg bg01_komnata_evy_left scroll=0.476 transition=fade transitionMs=650
show eva road_surprised
eva: "М-м… Что это?"
"Эва встаёт с кровати и заглядывает в окно."
bg bg51_lyumen_s_konvertom
hide all
"За стеклом на подоконнике сидит белая сова. В её перьях вспыхивают золотые искорки, а в клюве зажат конверт."
lumen: "~Уху-у~"
bg bg01_komnata_evy
bg bg01_komnata_evy_left scroll=0.476 transition=fade transitionMs=650
show eva road_surprised
eva: "Ой… Ты кто такая? Настоящая сова? У нас в Вересковом Доле совы не летают днём!"
bg bg01_komnata_evy_right scroll=0.524 transition=fade transitionMs=650
show lumen neutral
"Эва осторожно открывает окно. Сова важно перешагивает на подоконник и опускает конверт Эве в ладони."
bg bg01_komnata_evy_left scroll=0.476 transition=fade transitionMs=650
show eva road_shy
eva: "Это… мне?"
"На конверте — сургучная печать в форме звезды. Сова наклоняет голову, будто подталкивая: «Открывай»."
bg bg52_pismo_akademii
hide all
"Эва ломает печать. Из конверта сыплются крошечные золотые искры."
bg bg01_komnata_evy
bg bg01_komnata_evy_left scroll=0.476 transition=fade transitionMs=650
show eva road_surprised
eva: "«Уважаемая Эва. С радостью сообщаем, что вы зачислены в Академию волшебства на стипендиальное место…»"
show eva road_happy
eva: "Зачислена… Стипендия… МАМА!"
bg bg01_komnata_evy_right scroll=0.524 transition=fade transitionMs=650
show mama neutral
"По лестнице торопливо поднимаются шаги. В комнату заглядывает мама с полотенцем в руках."
mama: "Что случилось? Ты не обожглась?"
bg bg01_komnata_evy_left scroll=0.476 transition=fade transitionMs=650
show eva road_happy
eva: "Меня приняли! В Академию! По-настоящему!"
bg bg01_komnata_evy_right scroll=0.524 transition=fade transitionMs=650
show mama tears
"Мама берёт письмо, читает и прижимает ладонь к губам."
mama: "Я знала. Все эти ночи над книгами… Я знала, что ты сможешь."
bg bg01_komnata_evy_left scroll=0.476 transition=fade transitionMs=650
show eva road_sad
eva: "А вдруг я там окажусь самой слабой? Там же учатся дети великих магов."
bg bg01_komnata_evy_right scroll=0.524 transition=fade transitionMs=650
show mama tears
mama: "Тогда будешь учиться. И не бойся просить о помощи — это не слабость, солнышко."
"Сова тихо ухает, расправляет крылья и вылетает в окно. В воздухе остаются золотые искры."
bg bg01_komnata_evy_left scroll=0.476 transition=fade transitionMs=650
show eva road_neutral
eva: "Она даже не попрощалась…"
bg bg01_komnata_evy_right scroll=0.524 transition=fade transitionMs=650
show mama tears
mama: "Корабль за тобой прилетит завтра на рассвете. У нас остался один вечер."
hide all
bg bg65_art
"Лучи сургучной звезды дрогнули. Один из них указывает прямо на Эву."
bg bg01_komnata_evy
"Эва поворачивает конверт боком. Золотая звезда остаётся остриём к ней. Она обходит стол. Звезда поворачивается следом."
bg bg01_komnata_evy_right scroll=0.524 transition=fade transitionMs=650
show mama neutral
mama: "Опять…"
bg bg01_komnata_evy_left scroll=0.476 transition=fade transitionMs=650
show eva road_neutral
eva: "Что значит «опять»?"
"Мама уже достаёт с верхней полки шкатулку. На крышке видна точно такая же пятиконечная вмятина."
menu numbered=false title="Что мама узнала в печати?"
choice "Спросить прямо"
  set seed = seed + 811
  set x_mother = 1
  set dr = dr + 5
  if dr > 100
    set dr = 100
  end
  if dr < 0
    set dr = 0
  end
  "Дружба +5 → {dr}"
  bg bg01_komnata_evy_right scroll=0.524 transition=fade transitionMs=650
  show mama neutral
  mama: "Я видела такую у твоей бабушки. Остальное расскажу, когда ты будешь готова."
  goto m01_menu
choice "Запомнить узор молча"
  set seed = seed + 818
  set zn = zn + 5
  if zn > 100
    set zn = 100
  end
  if zn < 0
    set zn = 0
  end
  "Знания +5 → {zn}"
  goto m01_menu
end

scene m01_menu
menu numbered=false title="Как Эва проведёт последний вечер дома?"
choice "А) Повторить учебник «Основы светлой магии»"
  set seed = seed + 10
  goto m01_a
choice "Б) Попрощаться с соседями и помочь маме"
  set seed = seed + 17
  goto m01_b
end

scene m01_a
bg bg01_komnata_evy
hide all
"📍 Комната Эвы, вечер"
bg bg01_komnata_evy_left scroll=0.476 transition=fade transitionMs=650
show eva road_serious
"Эва раскладывает на кровати конспекты и до поздней ночи перечитывает главу о знаках света."
"На полях учебника нарисован странный символ — сова, держащая звезду."
eva: "Сова и звезда… Совсем как печать на письме. Запомню."
set zn = zn + 10
if zn > 100
  set zn = 100
end
if zn < 0
  set zn = 0
end
"✦ Знания +10 → {zn}"
set f_textbook = 1
goto m02

scene m01_b
bg bg02_ulitsa_gorodka
hide all
"📍 Улица Верескового Дола, вечер"
bg bg02_ulitsa_gorodka_left scroll=0.476 transition=fade transitionMs=650
show eva road_happy
"Эва обходит соседей: пекарь даёт ей в дорогу пирожки, старушка Марта — тёплые варежки. У крыльца её ждёт мама с перешитым плащом."
bg bg02_ulitsa_gorodka_right scroll=0.524 transition=fade transitionMs=650
show mama neutral
mama: "Возьми. Это моя лента-оберег. Пусть хранит тебя там, где меня не будет."
hide all
bg bg64_art
"Мама кладёт Эве на ладонь голубую ленту. На кончике вспыхивает крошечная золотая звезда."
bg bg02_ulitsa_gorodka
bg bg02_ulitsa_gorodka_left scroll=0.476 transition=fade transitionMs=650
show eva road_shy
eva: "Я буду писать каждую неделю. Обещаю."
set dr = dr + 10
if dr > 100
  set dr = 100
end
if dr < 0
  set dr = 0
end
"♥ Дружба +10 → {dr}"
set charm = 1
"🎀 Оберег мамы: +10 % к первой проверке шанса."
set x_ribbon = 1
goto m02

scene m02
bg bg02_ulitsa_gorodka
hide all
"📍 Улица Верескового Дола, рассвет"
"Над крышами городка из тумана выплывает огромный деревянный корабль с белыми парусами. Соседи высыпают на улицу и машут руками."
bg bg02_ulitsa_gorodka_left scroll=0.476 transition=fade transitionMs=650
show eva road_happy
"Эва обнимает маму и поднимается по верёвочному трапу."
bg bg03_paluba_albatrosa
hide all
"📍 Палуба летучего корабля «Альбатрос», день"
"Корабль покачивается над облаками. На палубе толпятся ученики в разноцветной форме: белой, чёрной, синей и зелёной."
bg bg03_paluba_albatrosa_left scroll=0.476 transition=fade transitionMs=650
show eva road_shy
eva: "Сколько их… И все такие уверенные."
"Из ближней каюты доносится звон посуды и тонкий писк."
bg bg03_paluba_albatrosa_right scroll=0.524 transition=fade transitionMs=650
show avrora road_angry
avrora: "Уголёк! Вылезай из чайника! Это не твой домик!"
bg bg03_paluba_albatrosa scroll=0.5 transition=fade transitionMs=650
show alarih road_neutral
"С другой стороны у борта сидит мальчик с толстой книгой. Он даже не поднимает головы."
"А в конце коридора видна свободная каюта."
goto m02_menu

scene m02_menu
menu numbered=false title="Куда сесть Эве?"
choice "А) К рыжей девочке с саламандрой"
  set seed = seed + 24
  goto m02_a
choice "Б) К мальчику с книгой"
  set seed = seed + 31
  goto m02_b
choice "В) В пустую каюту"
  set seed = seed + 38
  goto m02_c
end

scene m02_a
bg bg04_kayuta
hide all
"📍 Каюта корабля"
bg bg04_kayuta_right scroll=0.524 transition=fade transitionMs=650
show avrora road_angry
"Эва заглядывает в каюту. Рыжая девочка стоит на диванчике, а по полу носится маленькая огненная ящерка."
bg bg04_kayuta_left scroll=0.476 transition=fade transitionMs=650
show eva road_light
eva: "Давай я помогу!"
"Эва зажигает на ладони огонёк. Саламандра замирает, заворожённая светом, и Эва осторожно берёт её в руки."
bg bg04_kayuta_right scroll=0.524 transition=fade transitionMs=650
show avrora road_laugh
avrora: "Ого! Он никого к себе не подпускает! Я Аврора. А это Уголёк — гроза чайников и подушек."
bg bg04_kayuta_left scroll=0.476 transition=fade transitionMs=650
show eva road_happy
eva: "Эва. Приятно познакомиться… и тебе, Уголёк."
set dr = dr + 5
if dr > 100
  set dr = 100
end
if dr < 0
  set dr = 0
end
"♥ Дружба +5 → {dr}"
"В дверь стучат. На пороге стоит мальчик с книгой и пустой чашкой."
bg bg04_kayuta scroll=0.5 transition=fade transitionMs=650
show alarih road_neutral
alarih: "Кто-нибудь терял огненного ящера? Он утащил моё печенье."
bg bg04_kayuta_right scroll=0.524 transition=fade transitionMs=650
show avrora road_laugh
avrora: "Уголёк! Я же просила взять только одно. Заходи, у нас ещё целая пачка."
bg bg04_kayuta scroll=0.5 transition=fade transitionMs=650
show alarih road_smile
alarih: "Я Аларих. Если можно, сяду подальше от его зубов."
bg bg04_kayuta_left scroll=0.476 transition=fade transitionMs=650
show eva road_happy
eva: "А я Эва. Подвинь книгу, здесь как раз хватит места."
goto m02_talk

scene m02_b
bg bg04_kayuta
bg bg04_kayuta scroll=0.5 transition=fade transitionMs=650
show alarih road_neutral
"Эва садится рядом с мальчиком. На обложке его книги — тот же символ: сова, держащая звезду."
bg bg04_kayuta_left scroll=0.476 transition=fade transitionMs=650
show eva road_shy
eva: "Извини… это руны основателей?"
bg bg04_kayuta scroll=0.5 transition=fade transitionMs=650
show alarih road_neutral
alarih: "Да. Ты их знаешь?"
bg bg04_kayuta_left scroll=0.476 transition=fade transitionMs=650
show eva road_neutral
eva: "Немного. Видела этот знак в учебнике. И на печати письма."
bg bg04_kayuta scroll=0.5 transition=fade transitionMs=650
show alarih road_smile
alarih: "Меня зовут Аларих. Если ты читаешь руны в дороге на учёбу, мы, кажется, подружимся."
"Следующий час они спорят о том, как правильно читается руна «рассвет»."
set zn = zn + 5
if zn > 100
  set zn = 100
end
if zn < 0
  set zn = 0
end
"✦ Знания +5 → {zn}"
bg bg04_kayuta_right scroll=0.524 transition=fade transitionMs=650
show avrora road_neutral
"Из коридора в каюту заглядывает рыжая девочка. У неё на плече сидит огненная саламандра."
avrora: "Можно к вам? Я Аврора. И этот соня со мной, его зовут Уголёк."
bg bg04_kayuta_left scroll=0.476 transition=fade transitionMs=650
show eva road_happy
eva: "Конечно! Я Эва, а это Аларих. Мы как раз пытаемся прочитать название нашего будущего дома."
goto m02_talk

scene m02_c
bg bg04_kayuta
hide all
"📍 Пустая каюта"
bg bg04_kayuta_right scroll=0.524 transition=fade transitionMs=650
show voron road_neutral
"Эва садится у иллюминатора. Дверь распахивается, и в каюту входит темноволосый мальчик в чёрной толстовке на молнии."
voron: "О. Стипендиатка. Академия теперь раздаёт места за красивые глаза?"
bg bg04_kayuta_left scroll=0.476 transition=fade transitionMs=650
show eva road_serious
eva: "Нет. За экзамены. Можешь попробовать."
bg bg04_kayuta_right scroll=0.524 transition=fade transitionMs=650
show voron road_angry
voron: "Острая. Посмотрим, надолго ли тебя хватит."
"В дверях появляются рыжая девочка с саламандрой на плече и мальчик с книгой."
bg bg04_kayuta_right scroll=0.524 transition=fade transitionMs=650
show avrora road_angry
avrora: "Эй, Ворон, твоя каюта на корме. Или ты заблудился, как в прошлый раз?"
bg bg04_kayuta scroll=0.5 transition=fade transitionMs=650
show alarih road_serious
alarih: "Технически он заблудился дважды."
"Ворон фыркает и уходит, хлопнув дверью."
bg bg04_kayuta_right scroll=0.524 transition=fade transitionMs=650
show avrora road_laugh
avrora: "Не обращай внимания. Я Аврора, это Аларих. Садись с нами!"
set dr = dr + 5
if dr > 100
  set dr = 100
end
if dr < 0
  set dr = 0
end
"♥ Дружба +5 → {dr}"
set f_voron_conflict = 1
"Ворон замечает печать на конверте. На секунду Эве кажется, что он сейчас извинится."
bg bg04_kayuta_right scroll=0.524 transition=fade transitionMs=650
show voron road_neutral
voron: "У нас в архиве такие письма хранят под замком. Убери, пока никто не увидел."

menu numbered=false title="Что ответить Ворону?"
choice "Тихо спросить об архиве"
  set seed = seed + 811
  set f_seal = 1
  bg bg04_kayuta_right scroll=0.524 transition=fade transitionMs=650
  show voron road_neutral
  voron: "В семейной книге есть точно такой оттиск."
  goto m02_talk
choice "Потребовать, чтобы он отстал"
  set seed = seed + 818
  set x_distrust = 1
  "Ворон складывает руки на груди и отходит к окну."
  goto m02_talk
end

scene m02_talk
bg bg04_kayuta
hide all
"Аврора ставит на стол чашку. Уголёк сворачивается в ней клубком, а Аларих раскрывает книгу на странице с четырьмя гербами."
bg bg04_kayuta_left scroll=0.476 transition=fade transitionMs=650
show eva road_shy
eva: "А почему под каждым гербом форма разного цвета? Или это глупый вопрос?"
bg bg04_kayuta_right scroll=0.524 transition=fade transitionMs=650
show avrora road_laugh
avrora: "Совсем не глупый! В Академии четыре дома, и у каждого своя форма. Вот эта, белая с золотом, — у Дома Рассвета. Туда берут смелых и добрых."
bg bg04_kayuta scroll=0.5 transition=fade transitionMs=650
show alarih road_neutral
alarih: "А чёрную с золотом носят в Доме Полуночи. Там ценят честолюбие и выдержку. Синяя с серебром — у Прилива, туда берут самых умных. А зелёная с бронзой — у Дома Корней. Там ценят трудолюбие и заботу."
bg bg04_kayuta_right scroll=0.524 transition=fade transitionMs=650
show avrora road_laugh
avrora: "В какой дом попадёшь, решает Звёздная сфера. Говорят, она видит, что у тебя внутри."
bg bg04_kayuta_left scroll=0.476 transition=fade transitionMs=650
show eva road_neutral
eva: "Как в маминой сказке! Она говорила, что в сфере видны основатели."
bg bg04_kayuta scroll=0.5 transition=fade transitionMs=650
show alarih road_neutral
alarih: "На гравюре их четверо. Вот Заря в белом и Полночь в чёрном. А рядом с ними основатели Прилива и Корней."
bg bg04_kayuta_right scroll=0.524 transition=fade transitionMs=650
show avrora road_neutral
avrora: "За форму не переживай. После распределения всем выдадут подходящую."
bg bg04_kayuta_left scroll=0.476 transition=fade transitionMs=650
show eva road_neutral
eva: "Даже тем, кто учится по стипендии?"
bg bg04_kayuta scroll=0.5 transition=fade transitionMs=650
show alarih road_smile
alarih: "Конечно. Только зимний экзамен лучше не заваливать. От него зависит, сохранишь ли стипендию."








bg bg04_kayuta_right scroll=0.524 transition=fade transitionMs=650
show avrora road_laugh
avrora: "Зато моя бабушка Агата говорит, что Академия стоит на настоящей упавшей звезде! И что раз в сто лет, в Ночь звездопада, замок просыпается!"
bg bg04_kayuta scroll=0.5 transition=fade transitionMs=650
show alarih road_smile
alarih: "Твоя бабушка историк, а не астроном."
bg bg04_kayuta_right scroll=0.524 transition=fade transitionMs=650
show avrora road_laugh
avrora: "Моя бабушка — легенда!"
"За иллюминатором облака расступаются. Внизу на скале над озером вырастает замок с десятками башен."
bg bg05_vid_na_akademiyu
hide all
"📍 Вид на Академию с неба, закат"
"Золотой закат отражается в озере Тихой Луны. В окнах замка одна за другой зажигаются свечи."
bg bg05_vid_na_akademiyu_left scroll=0.476 transition=fade transitionMs=650
show eva road_surprised
eva: "Она… настоящая."
bg bg05_vid_na_akademiyu_right scroll=0.524 transition=fade transitionMs=650
show avrora road_laugh
avrora: "Добро пожаловать домой, Эва."
goto m03

scene m03
bg bg06_vorota
hide all
"📍 Главные ворота Академии и мост"
bg bg06_vorota_left scroll=0.476 transition=fade transitionMs=650
show eva road_surprised
"Ученики идут по длинному мосту к воротам с золотой звездой. Фонари вспыхивают сами собой, когда кто-то проходит мимо."
bg bg07_zal_tysyachi_svechey
hide all
"📍 Зал Тысячи свечей"
"Под сводчатым потолком парят сотни свечей. В торцевой стене сияет огромный витраж: белая сова держит в лапах звезду."
bg bg07_zal_tysyachi_svechey_right scroll=0.524 transition=fade transitionMs=650
show orion neutral
"На возвышении стоит высокий старик с серебряной бородой."
orion: "Добро пожаловать в Академию волшебства. Я — архимагистр Орион. Сегодня каждый из вас найдёт свой дом."
orion: "Перед вами Звёздная сфера. Сначала она покажет вам четырёх основателей, затем вспыхнет цветом вашего дома."
"В глубине стекла возникают четыре знакомые фигуры. Эва узнаёт их по гравюре из книги Алариха."
"Аврору и Алариха вызывают по очереди. Оба раза сфера вспыхивает белым с золотом. Аврора машет Эве от стола Рассвета."
bg bg07_zal_tysyachi_svechey_right scroll=0.524 transition=fade transitionMs=650
show lira neutral
lira: "Эва из Верескового Дола."
bg bg07_zal_tysyachi_svechey_left scroll=0.476 transition=fade transitionMs=650
show eva road_scared
"Эва подходит к постаменту. Сердце колотится так, что слышно в ушах."
bg bg53_zvezdnaya_sfera
hide all
"Под ладонью Эвы стекло теплеет. Кто-то шепчет совсем близко: «Наконец-то». Вспыхивает белый свет, и на мгновение гаснут свечи."
"По залу проносится испуганный шёпот. Свечи загораются снова."
bg bg07_zal_tysyachi_svechey
bg bg07_zal_tysyachi_svechey_right scroll=0.524 transition=fade transitionMs=650
show orion surprised
orion: "Дом Рассвета. Как и ожидалось… и всё же не совсем."
bg bg07_zal_tysyachi_svechey_left scroll=0.476 transition=fade transitionMs=650
show eva road_scared
eva: "Я… я что-то сделала не так?"
bg bg07_zal_tysyachi_svechey_right scroll=0.524 transition=fade transitionMs=650
show orion neutral
orion: "Иногда важнее не то, что ты сделала, а то, что откликнулось на тебя. Садись, дитя."
bg bg07_zal_tysyachi_svechey_right scroll=0.524 transition=fade transitionMs=650
show lira neutral
lira: "Добро пожаловать в Рассвет! Возьми форму своего дома и ученический кристалл. На первом занятии научишься направлять через него свет."
"Через несколько минут Эва возвращается из гардеробной в белой форме с золотой отделкой. Аврора уже заняла ей место рядом с Аларихом."
bg bg07_zal_tysyachi_svechey_left scroll=0.476 transition=fade transitionMs=650
show eva happy
"Эва едва успевает сесть, как замечает на себе пристальный взгляд."



bg bg07_zal_tysyachi_svechey_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
"За дальним столом высокая женщина с фиолетовыми волосами не сводит с Эвы глаз."
bg bg07_zal_tysyachi_svechey_right scroll=0.524 transition=fade transitionMs=650
show avrora surprised
avrora: "Ты видела?! Свечи погасли! Такого не было ни разу!"
bg bg07_zal_tysyachi_svechey scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "Посмотри на сферу. Помнишь, сколько человек было на гравюре?"
hide all
bg bg66_art
"Между четырьмя основателями появляется ещё один человек. Он встаёт в просвет между Зарёй и Полночью."
"Эва отнимает руку от стола и пересчитывает фигуры. Пять. Пятый поворачивается к ней, и стекло пустеет."

bg bg07_zal_tysyachi_svechey
bg bg07_zal_tysyachi_svechey_right scroll=0.524 transition=fade transitionMs=650
show orion surprised
orion: "Этого не может быть… Пятый портрет ведь закрыли."
bg bg07_zal_tysyachi_svechey_left scroll=0.476 transition=fade transitionMs=650
show eva surprised
eva: "Господин ректор, вы сказали «пятый портрет»? Кто там изображён?"
bg bg07_zal_tysyachi_svechey_right scroll=0.524 transition=fade transitionMs=650
show orion serious
orion: "Я сказал «пятый ряд». Там ещё есть места."
"Ректор торопливо накрывает сферу тканью. Эва понимает, что при всём зале он отвечать не станет."
goto m03_menu

scene m03_menu
menu numbered=false title="Что Эва сделает после распределения?"
choice "А) Рассказать друзьям о тепле и голосе"
  set seed = seed + 45
  goto m03_a
choice "Б) Промолчать"
  set seed = seed + 52
  goto m03_b
choice "В) После ужина подойти к ректору"
  set seed = seed + 59
  goto m03_c
end

scene m03_a
bg bg07_zal_tysyachi_svechey_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "Я насчитала в сфере пятерых. А когда коснулась стекла, кто-то прошептал: «Наконец-то»."
bg bg07_zal_tysyachi_svechey scroll=0.5 transition=fade transitionMs=650
show alarih worried
alarih: "В старых хрониках писали, что Звёздное сердце иногда говорит с учениками. Но это было сто лет назад…"
bg bg07_zal_tysyachi_svechey_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "Значит, у нас есть тайна! Обожаю тайны!"
set dr = dr + 5
if dr > 100
  set dr = 100
end
if dr < 0
  set dr = 0
end
"♥ Дружба +5 → {dr}"
set x_five = 1
goto m04

scene m03_b
bg bg07_zal_tysyachi_svechey_left scroll=0.476 transition=fade transitionMs=650
show eva shy
eva: "Наверное, просто сквозняк. Пойдёмте есть."
"Друзья переглядываются, но не спорят."
bg bg07_zal_tysyachi_svechey_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
"Женщина с фиолетовыми волосами что-то записывает в маленькую книжку."
set f_selena_watch = 1
goto m04

scene m03_c
bg bg25_kabinet_rektora
hide all
"📍 Кабинет ректора, поздний вечер"
bg bg25_kabinet_rektora_left scroll=0.476 transition=fade transitionMs=650
show eva shy
"Эва поднимается по винтовой лестнице и стучит в дверь круглого кабинета. Под потолком медленно вращается карта звёзд."
bg bg25_kabinet_rektora_right scroll=0.524 transition=fade transitionMs=650
show orion neutral
orion: "Входи, Эва. Я ждал, что ты придёшь."
bg bg25_kabinet_rektora_left scroll=0.476 transition=fade transitionMs=650
show eva shy
eva: "Профессор, кто стоял между Зарёй и Полночью? Почему вы закрыли сферу?"
bg bg25_kabinet_rektora_right scroll=0.524 transition=fade transitionMs=650
show orion serious
orion: "Я не должен был говорить о портрете при всех. Сначала посмотри на старые карты неба. На них остались знаки, которые исчезли из ваших учебников."
"Ректор протягивает ей маленький бронзовый ключ."
orion: "Это ключ от Обсерватории. Приходи туда, когда захочешь подумать."
set f_observatory = 1
set x_slip = 1
set zn = zn + 5
if zn > 100
  set zn = 100
end
if zn < 0
  set zn = 0
end
"Знания +5 → {zn}"
hide all
bg bg21_art
"Эва пробует ключ. Под куполом обсерватории вращаются пять бронзовых колец."
goto m04

scene m04
"🍂 Акт I «Шёпот стен»"
bg bg14_spalnya_devochek
hide all
"📍 Спальня девочек в башне Рассвета, утро"
bg bg14_spalnya_devochek_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
"Эву будит луч солнца и возмущённый писк: Уголёк устроился на её подушке."
bg bg14_spalnya_devochek_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "Подъём! Первый урок — светлая магия у профессора Лиры. Опоздаем — она превратит нас в подсвечники!"
bg bg14_spalnya_devochek_left scroll=0.476 transition=fade transitionMs=650
show eva scared
eva: "Она правда так может?"
bg bg14_spalnya_devochek_right scroll=0.524 transition=fade transitionMs=650
show avrora neutral
avrora: "Не проверяла. И не хочу."
bg bg15_kabinet_svetloy_magii
hide all
"📍 Кабинет светлой магии"
"Парты стоят полукругом. Под потолком висят светящиеся шары, на стенах — схемы созвездий. Ученики Рассвета и Полуночи занимают места."
bg bg15_kabinet_svetloy_magii_right scroll=0.524 transition=fade transitionMs=650
show lira neutral
"У кафедры стоит строгая женщина в белой мантии с золотом. Очки в тонкой оправе блестят."
lira: "Доброе утро. Сегодня вы зажжёте свой первый огонёк-светлячок. Не представляйте пламя. Представьте маленькую звезду, которой доверяете."
bg bg15_kabinet_svetloy_magii_right scroll=0.524 transition=fade transitionMs=650
show voron neutral
"За соседней партой сидит Ворон, первокурсник из Полуночи. Он наклоняется к приятелю, но говорит достаточно громко для всего класса."
voron: "Сейчас стипендиатка подожжёт тетрадь."
bg bg15_kabinet_svetloy_magii_right scroll=0.524 transition=fade transitionMs=650
show lira neutral
lira: "Мистер Ворон, оставьте прогнозы для метеорологов."
bg bg15_kabinet_svetloy_magii_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "Помнишь, как Уголёк замер у тебя на ладони? Попробуй зажечь такой же огонёк."
bg bg15_kabinet_svetloy_magii_left scroll=0.476 transition=fade transitionMs=650
show eva serious
"Эва вытягивает ладонь, закрывает глаза и вспоминает свечу в маминой комнате."
set chance = zn
if charm == 1
  set chance = chance + 10
  set charm = 0
  "🎀 Оберег мамы помогает: +10 %."
end
if potion_clear == 1
  set chance = chance + 10
  set potion_clear = 0
  "🧪 Зелье ясного взгляда помогает: +10 %."
end
if chance < 10
  set chance = 10
end
if chance > 90
  set chance = 90
end
set need = chance
set seed = (seed * 75 + 74) % 65537
set roll = 100 - (seed % 100)
"🎲 Шанс успеха — {chance} %. Успех при броске от 1 до {chance} включительно."
if roll <= need
  "✨ Выпало {roll} — удача!"
  goto m04_ok
end
"✖ Выпало {roll} — неудача."
goto m04_fail

scene m04_ok
bg bg15_kabinet_svetloy_magii_left scroll=0.476 transition=fade transitionMs=650
show eva light
"На ладони Эвы распускается ровный золотой огонёк. Он поднимается под потолок и кружит среди светящихся шаров."
bg bg15_kabinet_svetloy_magii_right scroll=0.524 transition=fade transitionMs=650
show lira smile
lira: "Превосходно. Чистый свет, без единой искры. Мисс Эва, по четвергам у меня собирается кружок «Звездочёты». Я жду вас."
bg bg15_kabinet_svetloy_magii_left scroll=0.476 transition=fade transitionMs=650
show eva happy
eva: "Спасибо, профессор!"
set zn = zn + 5
if zn > 100
  set zn = 100
end
if zn < 0
  set zn = 0
end
"✦ Знания +5 → {zn}"
set f_observatory = 1
goto m04_evening

scene m04_fail
bg bg15_kabinet_svetloy_magii_left scroll=0.476 transition=fade transitionMs=650
show eva scared
"Огонёк вспыхивает и рассыпается снопом искр. Одна искра прыгает на мантию Ворона, и тот вскакивает, хлопая по рукаву."
bg bg15_kabinet_svetloy_magii_right scroll=0.524 transition=fade transitionMs=650
show voron angry
voron: "Я же говорил! Она опасна!"
bg bg15_kabinet_svetloy_magii_right scroll=0.524 transition=fade transitionMs=650
show lira surprised
"Класс смеётся. Профессор Лира молча гасит искры взмахом руки."
goto m04_menu

scene m04_menu
menu numbered=false title="Что сделает Эва?"
choice "А) Попросить профессора Лиру о дополнительных занятиях"
  set seed = seed + 66
  goto m04_fa
choice "Б) Отшутиться вместе с Авророй"
  set seed = seed + 73
  goto m04_fb
choice "В) Огрызнуться на Ворона"
  set seed = seed + 80
  goto m04_fc
end

scene m04_fa
bg bg15_kabinet_svetloy_magii_left scroll=0.476 transition=fade transitionMs=650
show eva shy
"После урока Эва подходит к кафедре."
eva: "Профессор, можно мне заниматься дополнительно? Я хочу научиться."
bg bg15_kabinet_svetloy_magii_right scroll=0.524 transition=fade transitionMs=650
show lira smile
lira: "Просить о помощи — первый признак будущего мага. По четвергам, в Обсерватории."
set zn = zn + 5
if zn > 100
  set zn = 100
end
if zn < 0
  set zn = 0
end
"✦ Знания +5 → {zn}"
set f_observatory = 1
goto m04_evening

scene m04_fb
bg bg15_kabinet_svetloy_magii_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "Зато теперь Ворон самый яркий ученик на потоке!"
bg bg15_kabinet_svetloy_magii_left scroll=0.476 transition=fade transitionMs=650
show eva happy
eva: "Можно, я буду поджигать его каждый урок? Для яркости."
"Смеются даже ученики Полуночи. Ворон краснеет до ушей."
set dr = dr + 5
if dr > 100
  set dr = 100
end
if dr < 0
  set dr = 0
end
"♥ Дружба +5 → {dr}"
goto m04_evening

scene m04_fc
bg bg15_kabinet_svetloy_magii_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "Если бы кто-то не болтал под руку, всё бы получилось!"
bg bg15_kabinet_svetloy_magii_right scroll=0.524 transition=fade transitionMs=650
show voron angry
voron: "Валите всё на других, стипендиатка. Удобно."
set f_voron_conflict = 1
goto m04_evening

scene m04_evening
hide all
bg bg28_art
"Через осенний двор Эва возвращается в гостиную Дома Рассвета."
bg bg13_gostinaya_rassveta
hide all
"📍 Гостиная Дома Рассвета, вечер"
bg bg13_gostinaya_rassveta scroll=0.5 transition=fade transitionMs=650
show alarih neutral
"В камине потрескивает огонь. Аларих пишет конспект, Аврора пытается научить Уголька приносить перо."
alarih: "Кто хочет переписать мой конспект по истории магии? У меня лишняя копия."
goto m04_ev_menu

scene m04_ev_menu
menu numbered=false title="Чем заняться вечером?"
choice "Взять конспект и сесть заниматься"
  set seed = seed + 87
  set zn = zn + 5
  if zn > 100
    set zn = 100
  end
  if zn < 0
    set zn = 0
  end
  "✦ Знания +5 → {zn}"
  goto m05
choice "Помочь Авроре дрессировать Уголька"
  set seed = seed + 94
  set dr = dr + 5
  if dr > 100
    set dr = 100
  end
  if dr < 0
    set dr = 0
  end
  "♥ Дружба +5 → {dr}"
  goto m05
end

scene m05
bg bg11_koridor_noch
hide all
"📍 Коридор замка, ночь"
bg bg11_koridor_noch_left scroll=0.476 transition=fade transitionMs=650
show eva scared
"Эва возвращается из библиотеки после отбоя. Свечи в коридоре давно погасли, только луна светит в стрельчатые окна."
"Вдруг стены тихо скрипят. Коридор медленно поворачивается — и там, где только что была лестница, открывается новый проход."
show eva surprised
eva: "Так… коридоры же не умеют поворачивать. Правда?"
bg bg11_koridor_noch_right scroll=0.524 transition=fade transitionMs=650
show lumen neutral
"По стене бежит тонкая золотая тропка из крошечных звёздочек. В конце коридора на подоконнике сидит белая сова."
bg bg11_koridor_noch_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "Ты снова здесь… Это ты принесла мне письмо, да?"
"Сова молча поворачивает голову. Звёздная тропка вспыхивает ярче и убегает за угол."
show eva serious
eva: "Ладно. Значит, решать мне самой."
"В окне отражаются четыре статуи из ниши напротив. Пятая фигура прикладывает палец к губам. Эва оборачивается. В нише по-прежнему четверо."
eva: "Кого я вижу в стекле?"
bg bg11_koridor_noch_right scroll=0.524 transition=fade transitionMs=650
show lumen neutral
lumen: "Того, чьё имя оставили за дверью."
goto m05_menu

scene m05_menu
menu numbered=false title="Как поступить?"
choice "А) Пойти за светом одной"
  if l5a == 1
    "🔒 Этот путь уже пройден — нужно попробовать по-другому."
    goto m05_menu
  end
  set l5a = 1
  set seed = seed + 101
  goto m05_a
choice "Б) Вернуться и разбудить друзей"
  if l5b == 1
    "🔒 Этот путь уже пройден — нужно попробовать по-другому."
    goto m05_menu
  end
  set l5b = 1
  set seed = seed + 108
  goto m05_b
choice "В) Вернуться в спальню: завтра контрольная"
  if l5c == 1
    "🔒 Этот путь уже пройден — нужно попробовать по-другому."
    goto m05_menu
  end
  set l5c = 1
  set seed = seed + 115
  goto m05_c
end

scene m05_a
bg bg12_galereya_portretov
hide all
"📍 Галерея портретов, ночь"
"Тропка приводит Эву в длинную галерею. Портреты спят в золотых рамах. Впереди мелькает огонёк фонаря."
bg bg12_galereya_portretov_right scroll=0.524 transition=fade transitionMs=650
show morok neutral
"Эва прячется за колонной. Мимо проходит высокий худой человек в тёмно-зелёной мантии. В руке у него мешочек, из которого сыплется светящаяся пыль."
bg bg12_galereya_portretov_left scroll=0.476 transition=fade transitionMs=650
show eva scared
eva: "(шёпотом) Профессор Морок?.. Что он делает ночью со звёздной пылью?"
"Фонарь исчезает за поворотом. Тропка гаснет."
set dr = dr - 5
if dr > 100
  set dr = 100
end
if dr < 0
  set dr = 0
end
"♥ Дружба -5 → {dr}"
set f_m5a = 1
set x_suspect = 1
goto m06

scene m05_b
bg bg14_spalnya_devochek
hide all
"📍 Спальня девочек"
bg bg14_spalnya_devochek_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "Аврора! Аврора, проснись! Коридор повернул!"
bg bg14_spalnya_devochek_right scroll=0.524 transition=fade transitionMs=650
show avrora surprised
avrora: "М-м… Пусть поворачивает обратно… Что?! Коридор?! Я с тобой!"
bg bg14_spalnya_devochek scroll=0.5 transition=fade transitionMs=650
show alarih worried
"Через пять минут все трое крадутся по коридору. Аларих зевает, но книгу всё-таки прихватил с собой."
alarih: "Если нас поймают, я скажу, что лунатик."
bg bg11_koridor_noch
hide all
"📍 Коридор замка, ночь"
bg bg54_kamen_pyati_zvezd
hide all
"Тропка обрывается у старой стены. Эва зажигает огонёк, и в камне проступают пять звёзд в круге."
bg bg11_koridor_noch
bg bg11_koridor_noch scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "«Пять звёзд — одно сердце». Это руны основателей. Но основателей было четверо…"
bg bg11_koridor_noch_right scroll=0.524 transition=fade transitionMs=650
show avrora surprised
avrora: "Значит, кто-то не умеет считать. Или кто-то что-то скрывает."
set dr = dr + 5
if dr > 100
  set dr = 100
end
if dr < 0
  set dr = 0
end
"♥ Дружба +5 → {dr}"
if k1 == 0
  set k1 = 1
  set keys = keys + 1
  "⭐ Найден звёздный ключ! Ключей: {keys} из 5."
end
set x_reflection = 1
hide all
bg bg68_art
"Под ладонями друзей на камне остаётся отпечаток пяти звёзд."
set x_print = 1
goto m06

scene m05_c
bg bg14_spalnya_devochek
hide all
"📍 Спальня девочек"
bg bg14_spalnya_devochek_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
"Эва возвращается в спальню и повторяет билеты до полуночи."
eva: "Завтра. Посмотрю завтра. Наверное…"
"Утром коридор снова прямой, будто ничего и не было."
set zn = zn + 5
if zn > 100
  set zn = 100
end
if zn < 0
  set zn = 0
end
"✦ Знания +5 → {zn}"
goto m06

scene m06
bg bg16_klass_zelevareniya
hide all
"📍 Класс зельеварения в подземелье"
bg bg16_klass_zelevareniya_right scroll=0.524 transition=fade transitionMs=650
show morok strict
"Каменные своды, котлы на огне, зеленоватый пар. Ученики стоят у столов. Дверь распахивается, и входит профессор Морок."
morok: "Из моей кладовой пропала звёздная пыль. Это не ингредиент для школьных фокусов."
bg bg16_klass_zelevareniya_left scroll=0.476 transition=fade transitionMs=650
show eva scared
eva: "Вы думаете, это сделал кто-то из учеников?"
bg bg16_klass_zelevareniya_right scroll=0.524 transition=fade transitionMs=650
show morok neutral
morok: "Я думаю, что тот, кто взял пыль, не понимает, с чем играет. А теперь — «Зелье ясного взгляда». У вас час."
bg bg16_klass_zelevareniya_right scroll=0.524 transition=fade transitionMs=650
show avrora angry
avrora: "(шёпотом) Он смотрит на нас так, будто мы её съели."
goto m06_menu

scene m06_menu
if (f_m5a == 1)
  menu numbered=false title="Что делать Эве?"
  choice "А) После урока проследить за Мороком"
    if l6a == 1
      "🔒 Этот путь уже пройден — нужно попробовать по-другому."
      goto m06_menu
    end
    set l6a = 1
    set seed = seed + 122
    goto m06_a
  choice "Б) Честно рассказать про человека с фонарём"
    if l6b == 1
      "🔒 Этот путь уже пройден — нужно попробовать по-другому."
      goto m06_menu
    end
    set l6b = 1
    set seed = seed + 129
    goto m06_b
  choice "В) Сосредоточиться на зелье"
    if l6c == 1
      "🔒 Этот путь уже пройден — нужно попробовать по-другому."
      goto m06_menu
    end
    set l6c = 1
    set seed = seed + 136
    goto m06_c
  end
else
  menu numbered=false title="Что делать Эве?"
  choice "А) После урока проследить за Мороком"
    if l6a == 1
      "🔒 Этот путь уже пройден — нужно попробовать по-другому."
      goto m06_menu
    end
    set l6a = 1
    set seed = seed + 122
    goto m06_a
  choice "В) Сосредоточиться на зелье"
    if l6c == 1
      "🔒 Этот путь уже пройден — нужно попробовать по-другому."
      goto m06_menu
    end
    set l6c = 1
    set seed = seed + 136
    goto m06_c
  end
end

scene m06_a
bg bg17_kladovaya_moroka
hide all
"📍 Кладовая Морока"
bg bg17_kladovaya_moroka_left scroll=0.476 transition=fade transitionMs=650
show eva serious
"После урока Эва задерживается у двери кладовой. На полках не хватает нескольких банок. Морок выходит через заднюю дверь и спускается по узкой лестнице вниз."
"Внизу виднеется массивная дверь, окованная железом. Голубое свечение пробивается из-под неё."
show eva surprised
eva: "Дверь в подземелье… Куда она ведёт?"
set f_dungeon = 1
goto m07

scene m06_b
bg bg16_klass_zelevareniya_left scroll=0.476 transition=fade transitionMs=650
show eva scared
eva: "Профессор… Ночью я видела человека с фонарём и мешочком пыли. В галерее портретов."
bg bg16_klass_zelevareniya_right scroll=0.524 transition=fade transitionMs=650
show morok surprised
"Морок медленно поворачивается. Класс замирает."
show morok strict
morok: "Минус десять баллов Рассвету за прогулки после отбоя."
show morok neutral
"Он отворачивается, но на секунду в его глазах мелькает что-то похожее на уважение."
set zn = zn - 5
if zn > 100
  set zn = 100
end
if zn < 0
  set zn = 0
end
"✦ Знания -5 → {zn}"
set f_morok_step = 1
goto m07

scene m06_c
bg bg16_klass_zelevareniya_left scroll=0.476 transition=fade transitionMs=650
show eva serious
"Эва склоняется над котлом. Три капли росы, щепотка мяты, помешать по часовой стрелке…"
set chance = zn
if charm == 1
  set chance = chance + 10
  set charm = 0
  "🎀 Оберег мамы помогает: +10 %."
end
if potion_clear == 1
  set chance = chance + 10
  set potion_clear = 0
  "🧪 Зелье ясного взгляда помогает: +10 %."
end
if chance < 10
  set chance = 10
end
if chance > 90
  set chance = 90
end
set need = chance
set seed = (seed * 75 + 74) % 65537
set roll = 100 - (seed % 100)
"🎲 Шанс успеха — {chance} %. Успех при броске от 1 до {chance} включительно."
if roll <= need
  "✨ Выпало {roll} — удача!"
  goto m06_c_ok
end
"✖ Выпало {roll} — неудача."
goto m07

scene m06_c_ok
bg bg16_klass_zelevareniya_right scroll=0.524 transition=fade transitionMs=650
show morok smile
"Зелье становится прозрачным, как родниковая вода. Морок молча ставит «отлично» и разрешает взять флакон себе."
set potion_clear = 1
"🧪 Зелье ясного взгляда: +10 % к следующей проверке."
goto m07

scene m07
bg bg23_biblioteka
hide all
"📍 Библиотека, общий зал"
"Стеллажи уходят под потолок, по ним скользят летающие лестницы. Лампы с зелёными абажурами отбрасывают мягкий свет."
bg bg23_biblioteka_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "На корабле в твоей книге было четыре основателя. А в сфере я насчитала пятерых. И ректор что-то сказал про закрытый портрет."
bg bg23_biblioteka scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "В конце каждой главы есть ссылка на «Хроники основателей». Давай сверим рисунок с оригиналом."
bg bg23_biblioteka_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "Начнём с даты основания Академии. Если пятый был там с самого начала, о нём должна остаться запись."
bg bg23_biblioteka scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "Хроники хранятся в Запретной секции. Без разрешения туда не пустят."
bg bg23_biblioteka_right scroll=0.524 transition=fade transitionMs=650
show pero neutral
"У кованой решётки стоит худая женщина в очках на цепочке и с пером за ухом."
pero: "Всем что-нибудь нужно. Одним — знания, другим — приключения. Запретная секция — для разрешений, а не для приключений."
bg bg23_biblioteka_right scroll=0.524 transition=fade transitionMs=650
show avrora angry
avrora: "А можно мы не будем стоять тут до следующего семестра?"
goto m07_menu

scene m07_menu
if (zn >= 40)
  menu numbered=false title="Как попасть к хроникам?"
  choice "А) Попросить разрешение у профессора Лиры (нужно З ≥ 40)"
    set seed = seed + 143
    goto m07_a
  choice "Б) Пробраться ночью под «Покрывалом тени»"
    if l7b == 1
      "🔒 Этот путь уже пройден — нужно попробовать по-другому."
      goto m07_menu
    end
    set l7b = 1
    set seed = seed + 150
    goto m07_b
  choice "В) Пойти к мастеру Бору"
    set seed = seed + 157
    goto m07_c
  end
else
  menu numbered=false title="Как попасть к хроникам?"
  choice "Б) Пробраться ночью под «Покрывалом тени»"
    if l7b == 1
      "🔒 Этот путь уже пройден — нужно попробовать по-другому."
      goto m07_menu
    end
    set l7b = 1
    set seed = seed + 150
    goto m07_b
  choice "В) Пойти к мастеру Бору"
    set seed = seed + 157
    goto m07_c
  end
end

scene m07_a
bg bg15_kabinet_svetloy_magii
hide all
"📍 Кабинет светлой магии"
bg bg15_kabinet_svetloy_magii_left scroll=0.476 transition=fade transitionMs=650
show eva shy
eva: "Профессор, мне нужны «Хроники основателей» для доклада."
bg bg15_kabinet_svetloy_magii_right scroll=0.524 transition=fade transitionMs=650
show lira smile
lira: "Для доклада? Хорошо. Ваш кристалл достаточно светлый, чтобы я вам доверяла."
bg bg24_zapretnaya_sektsiya
hide all
"📍 Запретная секция"
bg bg24_zapretnaya_sektsiya_right scroll=0.524 transition=fade transitionMs=650
show pero neutral
"Мадам Квилл недовольно открывает решётку и выдаёт тяжёлую книгу."
bg bg24_zapretnaya_sektsiya scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "«В Ночь звездопада, раз в сто лет, Сердце должно быть зажжено вновь…»"
set f_chronicles = 1
set x_refusal = 1
set zn = zn + 5
if zn > 100
  set zn = 100
end
if zn < 0
  set zn = 0
end
"Знания +5 → {zn}"
"В хрониках сохранились слова об отказе пятого от власти."
goto m08

scene m07_b
bg bg24_zapretnaya_sektsiya
hide all
"📍 Запретная секция, ночь"
bg bg24_zapretnaya_sektsiya scroll=0.5 transition=fade transitionMs=650
show alarih serious
"Аларих шепчет руну. Троих друзей окутывает полупрозрачная тень. Они проскальзывают сквозь решётку."
bg bg24_zapretnaya_sektsiya_right scroll=0.524 transition=fade transitionMs=650
show avrora surprised
avrora: "(шёпотом) Ничего не трогайте. Книги здесь кусаются."
set chance = (zn + dr) / 2
if charm == 1
  set chance = chance + 10
  set charm = 0
  "🎀 Оберег мамы помогает: +10 %."
end
if potion_clear == 1
  set chance = chance + 10
  set potion_clear = 0
  "🧪 Зелье ясного взгляда помогает: +10 %."
end
if chance < 10
  set chance = 10
end
if chance > 90
  set chance = 90
end
set need = chance
set seed = (seed * 75 + 74) % 65537
set roll = 100 - (seed % 100)
"🎲 Шанс успеха — {chance} %. Успех при броске от 1 до {chance} включительно."
if roll <= need
  "✨ Выпало {roll} — удача!"
  goto m07_b_ok
end
"✖ Выпало {roll} — неудача."
goto m07_b_fail

scene m07_b_ok
bg bg24_zapretnaya_sektsiya_left scroll=0.476 transition=fade transitionMs=650
show eva surprised
"Эва находит «Хроники» и между страниц — пожелтевшую записку: «Пятый, чьё имя стёрто, вернётся в Ночь звездопада»."
set f_chronicles = 1
set f_note5 = 1
"Под запиской проступает зеркальная строка. Аларих подносит к странице начищенную до блеска ложечку."
bg bg24_zapretnaya_sektsiya scroll=0.5 transition=fade transitionMs=650
show alarih neutral
alarih: "«Четверо дали форму, пятый — отказ». От чего можно отказаться, чтобы об этом написали в летописи?"
bg bg24_zapretnaya_sektsiya_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "От чего-то, что очень хочется оставить себе."
set x_refusal = 1
set zn = zn + 5
if zn > 100
  set zn = 100
end
if zn < 0
  set zn = 0
end
"Знания +5 → {zn}"
"В хрониках сохранились слова об отказе пятого от власти."
goto m08

scene m07_b_fail
bg bg24_zapretnaya_sektsiya_right scroll=0.524 transition=fade transitionMs=650
show pero neutral
"В кармане Авроры просыпается Уголёк. Он чихает искрой, и тень рассеивается. Над ними нависает мадам Квилл с лампой."
pero: "Так-так. Приключения после отбоя. Завтра — к мастеру Бору, чистить загоны."
"Прежде чем книга захлопнулась, Эва успела прочитать два слова — «пятый отказался»."
goto m07_return

scene m07_return
"↩ Возврат В1: героев поймали. Игра возвращается к моменту М5, уже пройденные варианты закрыты."
bg bg33_hizhina_snaruzhi
hide all
"📍 Хижина Бора, утро"
bg bg33_hizhina_snaruzhi_left scroll=0.476 transition=fade transitionMs=650
show eva sad
"Всю неделю после занятий друзья чистят загоны у Бора. На поиски почти не остаётся времени."
bg bg33_hizhina_snaruzhi scroll=0.5 transition=fade transitionMs=650
show alarih worried
alarih: "Мой отец узнает. Он всегда узнаёт."
bg bg33_hizhina_snaruzhi_right scroll=0.524 transition=fade transitionMs=650
show avrora sad
avrora: "Зато мы теперь знаем, где живёт самый вонючий единорог академии."
"Через неделю, ночью, коридор снова поворачивает…"
set remarks = remarks + 1
"⚠ Замечание! Всего замечаний: {remarks} из 3."
if remarks >= 3 -> k6
goto m05

scene m07_c
"Друзья решают спросить того, кто помнит академию дольше всех. → М8."
goto m08

scene m08
bg bg33_hizhina_snaruzhi
hide all
"📍 Хижина Бора у опушки"
"Каменная хижина с соломенной крышей, огород, дымок из трубы. Из-за двери слышится низкое добродушное ворчание."
bg bg34_hizhina_vnutri
hide all
"📍 Хижина Бора, внутри"
bg bg34_hizhina_vnutri_right scroll=0.524 transition=fade transitionMs=650
show iskra neutral
"Внутри пахнет травами. У камина на соломе лежит маленький серебристый оленёнок с повязкой на ноге."
bg bg34_hizhina_vnutri_right scroll=0.524 transition=fade transitionMs=650
show bor worried
"Над ним склонился огромный человек с рыжеватой бородой."
bor: "Тише, тише. Искра не любит резких движений. Капкан в лесу кто-то поставил, представляете? В моём лесу!"
bg bg34_hizhina_vnutri_left scroll=0.476 transition=fade transitionMs=650
show eva shy
eva: "Можно я попробую помочь?"
bg bg34_hizhina_vnutri_right scroll=0.524 transition=fade transitionMs=650
show bor neutral
bor: "Свет — хорошее лекарство, если не пытаться им командовать."
goto m08_menu

scene m08_menu
menu numbered=false title="О чём попросить Бора?"
choice "А) Попробовать вылечить оленёнка светом"
  set seed = seed + 164
  goto m08_a
choice "Б) Расспросить о Звёздном сердце"
  set seed = seed + 171
  goto m08_b
choice "В) Спросить о новой преподавательнице"
  set seed = seed + 178
  goto m08_c
end

scene m08_a
bg bg34_hizhina_vnutri_left scroll=0.476 transition=fade transitionMs=650
show eva light
"Эва опускается на колени и кладёт ладонь на повязку. Тёплый свет струится сквозь пальцы."
set chance = zn
if charm == 1
  set chance = chance + 10
  set charm = 0
  "🎀 Оберег мамы помогает: +10 %."
end
if potion_clear == 1
  set chance = chance + 10
  set potion_clear = 0
  "🧪 Зелье ясного взгляда помогает: +10 %."
end
if chance < 10
  set chance = 10
end
if chance > 90
  set chance = 90
end
set need = chance
set seed = (seed * 75 + 74) % 65537
set roll = 100 - (seed % 100)
"🎲 Шанс успеха — {chance} %. Успех при броске от 1 до {chance} включительно."
if roll <= need
  "✨ Выпало {roll} — удача!"
  goto m08_a_ok
end
"✖ Выпало {roll} — неудача."
goto m08_girl

scene m08_a_ok
bg bg34_hizhina_vnutri_right scroll=0.524 transition=fade transitionMs=650
show iskra neutral
"Оленёнок поднимает голову, встаёт и тычется носом Эве в ладонь."
bg bg34_hizhina_vnutri_right scroll=0.524 transition=fade transitionMs=650
show bor neutral
bor: "Ну надо же! Она тебя запомнила. Теперь Искра тебя где угодно найдёт."
set f_iskra = 1
hide all
bg bg72_art
"На снятой повязке проступает нить чужих чар."
bg bg34_hizhina_vnutri
"На пальце Эвы остаётся тонкая фиолетовая нить. Она шевелится против ветра. Эва ослабляет свет, и узел распускается сам."
bg bg34_hizhina_vnutri_right scroll=0.524 transition=fade transitionMs=650
show bor neutral
bor: "Теперь видишь, что болело? Ты сняла чужие чары. Запомни, как держала руку."
set f_thread = 1
goto m08_girl

scene m08_b
bg bg34_hizhina_vnutri_right scroll=0.524 transition=fade transitionMs=650
show bor worried
bor: "Сердце? Звёздное? Ох, не моё это дело… Совы зря не прилетают, вот что я скажу. Спросите у сов."
bg bg34_hizhina_vnutri scroll=0.5 transition=fade transitionMs=650
show alarih smile
alarih: "Он только что сказал больше, чем хотел."
set f_owl_hint = 1
"Бор чертит на земле пять лучей и тут же стирает один сапогом."
bg bg34_hizhina_vnutri_right scroll=0.524 transition=fade transitionMs=650
show bor neutral
bor: "У озера есть дверь с таким знаком. Мы втроём её толкали до вечера. А открылась, когда я от своей свечки зажёг фонарь напарника."
set f_bor = 1
hide all
bg bg75_art
"В рассказе Бора дверь скрыта под корнями старой ивы."
bg bg34_hizhina_vnutri
goto m08_girl

scene m08_c
bg bg34_hizhina_vnutri_right scroll=0.524 transition=fade transitionMs=650
show bor worried
bor: "Профессор Селена? Вежливая. Очень вежливая. А по ночам ходит к озеру и стоит там часами. Странная."
set f_selena_susp = 1
goto m08_girl

scene m08_girl
bg bg20_oranzhereya
hide all
"📍 Оранжерея, после уроков"
bg bg20_oranzhereya_right scroll=0.524 transition=fade transitionMs=650
show lili neutral
"Эва заходит в оранжерею за листьями мяты для зелья. Между грядок со светящимися цветами сидит маленькая девочка в зелёной форме Дома Корней и шепчет что-то росточку в горшке."
bg bg20_oranzhereya_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "Привет. Ты с ним разговариваешь?"
bg bg20_oranzhereya_right scroll=0.524 transition=fade transitionMs=650
show lili scared
lili: "Ой! Я… да. Ему здесь одиноко, он ещё маленький. Я Мия. Из Корней."
bg bg20_oranzhereya_left scroll=0.476 transition=fade transitionMs=650
show eva happy
eva: "Я Эва. Можно я посмотрю?"
"Мия робко кивает. Росток под её пальцами разворачивает листок и тянется к огоньку на ладони Эвы."
bg bg20_oranzhereya_right scroll=0.524 transition=fade transitionMs=650
show lili happy
lili: "Ему нравится твой свет! Он обычно никого не любит, кроме меня."
goto m08_girl_menu

scene m08_girl_menu
menu numbered=false title="Что ответить Мии?"
choice "«Хочешь, будем вместе заниматься травологией?»"
  set x_trust = 1
  set seed = seed + 185
  set dr = dr + 5
  if dr > 100
    set dr = 100
  end
  if dr < 0
    set dr = 0
  end
  "♥ Дружба +5 → {dr}"
  goto m09
choice "«Мне пора, но я ещё зайду!»"
  set seed = seed + 192
  set zn = zn + 5
  if zn > 100
    set zn = 100
  end
  if zn < 0
    set zn = 0
  end
  "✦ Знания +5 → {zn}"
  goto m09
end

scene m09
bg bg22_sovinaya_bashnya
hide all
"📍 Совиная башня, рассвет"
bg bg22_sovinaya_bashnya_right scroll=0.524 transition=fade transitionMs=650
show lumen neutral
"Жёрдочки, солома, белые перья. В арочные окна врывается ветер. На самой высокой жёрдочке сидит знакомая белая сова."
bg bg22_sovinaya_bashnya_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "Привет. Ты ведь не обычная сова, правда?"
bg bg22_sovinaya_bashnya_right scroll=0.524 transition=fade transitionMs=650
show lumen glow
"Сова раскрывает крылья. Перья вспыхивают золотом, и на полу проступает круг из звёздных знаков."
lumen: "Меня зовут Люмен. Я говорю лишь с теми, кто слышит свет."
bg bg22_sovinaya_bashnya_right scroll=0.524 transition=fade transitionMs=650
show avrora surprised
avrora: "Она говорит! Сова говорит! Аларих, ты слышал?!"
bg bg22_sovinaya_bashnya scroll=0.5 transition=fade transitionMs=650
show alarih shy
alarih: "Я слышу только «ух». Видимо, мне не положено."
bg bg22_sovinaya_bashnya_right scroll=0.524 transition=fade transitionMs=650
show lumen neutral
lumen: "Я свет, что падает, но пола не касается. Я цвет без краски, день среди ночи. Найди меня — найдёшь первую дверь."
bg bg22_sovinaya_bashnya_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "Отражение луны в озере! Падает, но не касается!"
bg bg22_sovinaya_bashnya scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "Свеча. Она даёт свет в ночи."
bg bg22_sovinaya_bashnya_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "Или витраж… Свет проходит сквозь него, а цвет рождается без краски."
if zn >= 50 || f_owl_hint == 1
  "💡 На полу подсвечивается витражный узор — Эва догадывается, о чём загадка."
end
goto m09_menu

scene m09_menu
menu numbered=false title="Какой ответ дать Люмену?"
choice "А) Витраж в Зале Тысячи свечей"
  set seed = seed + 199
  goto m09_a
choice "Б) Отражение луны в озере"
  set seed = seed + 206
  goto m09_b
choice "В) Свеча"
  set seed = seed + 213
  goto m09_c
end

scene m09_a
bg bg22_sovinaya_bashnya_right scroll=0.524 transition=fade transitionMs=650
show lumen glow
lumen: "Ты смотришь не только на предмет, но и сквозь него. Ищи за совой со звездой."
set f_lumen = 1
goto m10

scene m09_b
bg bg38_bereg_ozera
hide all
"📍 Берег озера, ночь"
bg bg38_bereg_ozera_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
"Ночью друзья приходят к озеру. Лунная дорожка на воде, камыши. У воды стоит высокая фигура в мантии с узором затмения."
bg bg38_bereg_ozera_right scroll=0.524 transition=fade transitionMs=650
show avrora surprised
avrora: "(шёпотом) Это же профессор Селена… Что она шепчет над водой?"
"Селена оборачивается. Друзья падают в камыши."
set f_selena_susp = 1
"Отражённая луна дрожит. На противоположном берегу мелькает серебряный рукав Селены. В воду уходит дорожка мелких огней."
bg bg38_bereg_ozera_right scroll=0.524 transition=fade transitionMs=650
show lumen neutral
lumen: "Ты нашла дорогу к озеру. А книгу ищут там, где луна проходит сквозь цветное стекло."
set x_lake = 1
goto m10

scene m09_c
bg bg22_sovinaya_bashnya_left scroll=0.476 transition=fade transitionMs=650
show eva sad
"Люмен молча взмахивает крыльями и улетает в окно. Круг из знаков гаснет."
bg bg22_sovinaya_bashnya scroll=0.5 transition=fade transitionMs=650
show alarih shy
alarih: "Кажется, свеча — неправильный ответ. Прости."
goto m10

scene m10
bg bg31_pole_aerobola
hide all
"📍 Поле для аэробола"
bg bg31_pole_aerobola_left scroll=0.476 transition=fade transitionMs=650
show eva happy
"Высокие кольца-ворота, флаги четырёх домов. Трибуны гудят. Над полем носятся игроки на мётлах."
hide all
"Комментатор: «Рассвет против Полуночи! На метле Рассвета — Аврора, самая отчаянная ловчая сезона!»"
bg race
hide all
"Аврора проносится на метле над трибунами. Эва вскакивает со скамьи."
"С высоты доносится голос Авроры. «Эва, смотри! Сейчас сделаю мёртвую петлю!»"
"Метла дёргается и несётся задом наперёд. Аврора судорожно хватается за древко."
"«Я… я контролирую ситуацию!» — кричит Аврора и пытается выровнять метлу."
bg bg32_tribuny
bg bg32_tribuny_left scroll=0.476 transition=fade transitionMs=650
show eva scared
eva: "Ты летишь задом наперёд!"
bg bg32_tribuny scroll=0.5 transition=fade transitionMs=650
show alarih worried
alarih: "Это обычно признак потери контроля."
bg bg32_tribuny_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "Сначала спасём Аврору. Потом найдём виновника."
goto m10_menu

scene m10_menu
menu numbered=false title="Что делает Эва?"
choice "А) Поймать Аврору лучом света"
  set seed = seed + 220
  goto m10_a
choice "Б) Искать виновника на трибунах"
  set seed = seed + 227
  goto m10_b
choice "В) Следить за Вороном с палочкой"
  set seed = seed + 234
  goto m10_c
end

scene m10_a
bg bg32_tribuny_left scroll=0.476 transition=fade transitionMs=650
show eva light
"Эва вскидывает руки. С ладоней срывается широкий луч и превращается в светящуюся лестницу."
set bonus = 0
if dr >= 50
  set bonus = 10
  "♥ Друзья рядом: +10 % к шансу."
end
set chance = zn + bonus
if charm == 1
  set chance = chance + 10
  set charm = 0
  "🎀 Оберег мамы помогает: +10 %."
end
if potion_clear == 1
  set chance = chance + 10
  set potion_clear = 0
  "🧪 Зелье ясного взгляда помогает: +10 %."
end
if chance < 10
  set chance = 10
end
if chance > 90
  set chance = 90
end
set need = chance
set seed = (seed * 75 + 74) % 65537
set roll = 100 - (seed % 100)
"🎲 Шанс успеха — {chance} %. Успех при броске от 1 до {chance} включительно."
if roll <= need
  "✨ Выпало {roll} — удача!"
  goto m10_a_ok
end
"✖ Выпало {roll} — неудача."
goto m10_a_fail

scene m10_a_ok
bg bg32_tribuny_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
"Аврора соскальзывает по лучу прямо Эве в объятия. Трибуны взрываются аплодисментами."
show avrora laugh
avrora: "Ты мой герой! Ну, героиня! В общем, ты лучшая!"
set dr = dr + 10
if dr > 100
  set dr = 100
end
if dr < 0
  set dr = 0
end
"♥ Дружба +10 → {dr}"
"В расщепе рукояти Эва замечает крупинки звёздной пыли. Они выстроены ровными делениями, как на линейке."
show avrora neutral
avrora: "Смотри, последнее деление погасло, когда ты меня поймала."
bg bg32_tribuny_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "Кто-то засекал, сколько времени мне понадобится."
set x_dust = 1
hide all
bg bg69_art
"На ладони — пыль из рукояти. Вспышки идут через одинаковые промежутки времени."
goto m11

scene m10_a_fail
bg bg32_tribuny_right scroll=0.524 transition=fade transitionMs=650
show avrora sad
"Вспышка ослепляет судью, и матч засчитывают Полуночи. Аврора мягко падает в страховочное облако."
avrora: "Ну… зато я жива. И даже не помялась."
goto m11

scene m10_b
bg bg32_tribuny_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
"Эва обводит взглядом трибуны. В ложе преподавателей профессор Селена неотрывно смотрит на метлу Авроры и беззвучно шевелит губами."
bg bg32_tribuny_left scroll=0.476 transition=fade transitionMs=650
show eva scared
eva: "(про себя) Она… шепчет заклинание?"
"Селена замечает взгляд Эвы и вежливо улыбается. Метла Авроры выравнивается."
set f_selena_susp = 1
set x_watch = 1
goto m11

scene m10_c
bg bg32_tribuny_right scroll=0.524 transition=fade transitionMs=650
show voron neutral
"Эва смотрит на трибуну Полуночи. Ворон стоит с поднятой палочкой."
bg bg32_tribuny_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "Это он! Это всё он!"
"На самом деле Ворон просто запускает в небо зелёные искры в честь своей команды."
set f_voron_susp = 1
goto m11

scene m11
music waltz loop
bg bg08_zal_bal
hide all
"📍 Зал Тысячи свечей на Балу первого снега"
bg bg08_zal_bal_left scroll=0.476 transition=fade transitionMs=650
show eva happy
"С зачарованного потолка падает снег и тает, не долетая до пола. Под потолком кружатся ледяные звёзды. Играет музыка."
bg bg08_zal_bal_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "Эва, смотри, Аларих танцует! Ну, пытается."
bg bg08_zal_bal scroll=0.5 transition=fade transitionMs=650
show alarih shy
alarih: "Я изучаю ритм. Это научный подход."
bg bg08_zal_bal_right scroll=0.524 transition=fade transitionMs=650
show voron lost
"У дальней колонны один стоит Ворон. Он смотрит на двери, будто кого-то ждёт."
bg bg08_zal_bal_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "Ты не танцуешь?"
bg bg08_zal_bal_right scroll=0.524 transition=fade transitionMs=650
show voron lost
voron: "Жду родителей. Обещали прийти на бал. Хотя, кажется, у них опять нашлось что-то важнее."
"К окну подлетает почтовая сова. Ворон открывает раму, снимает с её лапки конверт и узнаёт отцовский герб."
voron: "Вместо того чтобы прийти, прислали письмо. Даже распечатывать не нужно."
"Он поворачивает конверт к Эве. У колонны замедляет шаг Аврора."
hide all
bg bg76_art
"На конверте отцовским почерком выведено всего четыре слова. «Не повторяй ошибку пятого»."
bg bg08_zal_bal
bg bg08_zal_bal_left scroll=0.476 transition=fade transitionMs=650
show eva surprised
eva: "Пятого? Это про основателя?"
bg bg08_zal_bal_right scroll=0.524 transition=fade transitionMs=650
show voron lost
voron: "Да. В нашей семье сохранился список всех пяти основателей. Последним там стоит Нокс. Это его портрет однажды закрыли."
bg bg08_zal_bal_left scroll=0.476 transition=fade transitionMs=650
show eva surprised
eva: "Значит, ректор тогда не оговорился. А в чём Нокс ошибся?"
bg bg08_zal_bal_right scroll=0.524 transition=fade transitionMs=650
show voron lost
voron: "Отец говорит, что он отдал то, что причиталось его детям. Подробностей мне не рассказывают."
if f_seal == 1
  bg bg08_zal_bal_left scroll=0.476 transition=fade transitionMs=650
  show eva neutral
  eva: "Такая же печать, как на моём письме. Вот чего ты тогда испугался на корабле."
  bg bg08_zal_bal_right scroll=0.524 transition=fade transitionMs=650
  show voron neutral
  voron: "Тише. У стен здесь отличная память."
end
goto m11_menu

scene m11_menu
if (f_voron_susp == 1)
  menu numbered=false title="Что сказать Ворону?"
  choice "А) Поговорить с ним по-доброму"
    set seed = seed + 241
    goto m11_a
  choice "Б) Пройти мимо"
    set seed = seed + 248
    goto m11_b
  choice "В) Обвинить его в саботаже матча"
    set seed = seed + 255
    goto m11_c
  end
else
  menu numbered=false title="Что сказать Ворону?"
  choice "А) Поговорить с ним по-доброму"
    set seed = seed + 241
    goto m11_a
  choice "Б) Пройти мимо"
    set seed = seed + 248
    goto m11_b
  end
end

scene m11_a
bg bg08_zal_bal_left scroll=0.476 transition=fade transitionMs=650
show eva shy
eva: "Знаю, каково это — ждать, что кто-то заметит, как ты стараешься. Пойдём к нам? Аврора принесла пирог."
bg bg08_zal_bal_right scroll=0.524 transition=fade transitionMs=650
show voron smile
voron: "…Только если пирог без саламандры."
set f_sprout = 1
voron: "Дома мне рассказывали, что Нокс мог оставить всю Академию своим детям. Представляешь, сколько поколений обижается на него за то, что он этого не сделал?"
bg bg08_zal_bal_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "А ты?"
bg bg08_zal_bal_right scroll=0.524 transition=fade transitionMs=650
show voron neutral
voron: "Я бы для начала спросил, хотят ли дети целую Академию."
set x_history = 1
if x_distrust == 0
  set dr = dr + 10
  if dr > 100
    set dr = 100
  end
  if dr < 0
    set dr = 0
  end
  "Дружба +10 → {dr}"
  set f_voron_ally = 1
else
  "Ворон пока не готов доверять Эве после ссоры на корабле."
end
goto m12

scene m11_b
"Эва возвращается к друзьям. Ворон так и стоит один до конца бала."
goto m12

scene m11_c
bg bg08_zal_bal_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "Это ты испортил метлу Авроры! Я видела палочку!"
bg bg08_zal_bal_right scroll=0.524 transition=fade transitionMs=650
show voron angry
voron: "Отлично. Просто отлично. Я запускал искры за свою команду. Но тебе же проще думать, что я злодей."
set f_voron_enemy = 1
set f_voron_ally = 0
"Ворон сжигает записку. Пепел оседает на манжете."
goto m12

scene m12
music academy loop
bg bg18_klass_artefaktoriki
hide all
"📍 Класс артефакторики"
bg bg18_klass_artefaktoriki_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
"Витрины с амулетами, медные механизмы, фиолетовые шторы. После урока профессор Селена задерживает Эву."
selena: "Мисс Эва. У вас редкий дар. Я видела, как погасли свечи на распределении."
bg bg55_braslet_seleny
hide all
"Она протягивает Эве тонкий серебряный браслет с фиолетовым камнем."
bg bg18_klass_artefaktoriki
bg bg18_klass_artefaktoriki_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
selena: "Он усилит ваш свет. Считайте это подарком от того, кто в вас верит."
bg bg18_klass_artefaktoriki_left scroll=0.476 transition=fade transitionMs=650
show eva shy
eva: "Я… я пока только учусь."
bg bg18_klass_artefaktoriki scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "(тихо) Любой артефакт стоит проверить. Особенно подаренный без объяснений."
bg bg18_klass_artefaktoriki_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
selena: "Осторожность полезна, мистер Аларих. Но не позволяйте ей стать страхом."
hide all
bg bg70_art
"Серебро холодеет. Свет кристалла утекает в две глубокие бороздки."
bg bg18_klass_artefaktoriki
"На внутренней стороне обруча две крошечные руны. «След». «Голод». Пока серебро рядом, ученический кристалл Эвы меркнет. Стоит отвести руку, он снова тёплый."
bg bg18_klass_artefaktoriki_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "А если однажды я забуду, как светить без вашей помощи?"
bg bg18_klass_artefaktoriki_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
selena: "Тогда я всегда буду рядом."
goto m12_menu

scene m12_menu
menu numbered=false title="Что сделать с браслетом?"
choice "А) Принять и носить"
  set seed = seed + 262
  goto m12_a
choice "Б) Вежливо отказаться"
  set seed = seed + 269
  goto m12_b
choice "В) Принять и показать Алариху"
  set seed = seed + 276
  goto m12_c
end

scene m12_a
bg bg18_klass_artefaktoriki_left scroll=0.476 transition=fade transitionMs=650
show eva happy
"Эва надевает браслет. Камень на секунду вспыхивает и гаснет."
bg bg18_klass_artefaktoriki_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
selena: "Он вам идёт."
set f_amulet_track = 1
goto m12_letter

scene m12_b
bg bg18_klass_artefaktoriki_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "Спасибо, профессор, но я хочу научиться сама."
bg bg18_klass_artefaktoriki_right scroll=0.524 transition=fade transitionMs=650
show selena cold
selena: "Похвально. Посмотрим, как далеко вы зайдёте сама."
set f_selena_cold = 1
goto m12_letter

scene m12_c
bg bg13_gostinaya_rassveta
hide all
"📍 Гостиная Дома Рассвета"
bg bg13_gostinaya_rassveta scroll=0.5 transition=fade transitionMs=650
show alarih serious
"Вечером Аларих кладёт браслет на стол и водит над ним рунным камнем."
set mx = zn
if dr > zn
  set mx = dr
end
set chance = mx
if charm == 1
  set chance = chance + 10
  set charm = 0
  "🎀 Оберег мамы помогает: +10 %."
end
if potion_clear == 1
  set chance = chance + 10
  set potion_clear = 0
  "🧪 Зелье ясного взгляда помогает: +10 %."
end
if chance < 10
  set chance = 10
end
if chance > 90
  set chance = 90
end
set need = chance
set seed = (seed * 75 + 74) % 65537
set roll = 100 - (seed % 100)
"🎲 Шанс успеха — {chance} %. Успех при броске от 1 до {chance} включительно."
if roll <= need
  "✨ Выпало {roll} — удача!"
  goto m12_c_ok
end
"✖ Выпало {roll} — неудача."
goto m12_c_fail

scene m12_c_ok
bg bg13_gostinaya_rassveta scroll=0.5 transition=fade transitionMs=650
show alarih worried
"На внутренней стороне браслета проступают крошечные руны."
alarih: "Это не руна силы. Это руна поиска. Кто носит браслет, того всегда видно."
bg bg13_gostinaya_rassveta_right scroll=0.524 transition=fade transitionMs=650
show avrora angry
avrora: "То есть она за тобой следит?!"
bg bg13_gostinaya_rassveta_left scroll=0.476 transition=fade transitionMs=650
show eva light
eva: "Значит, браслет может обмануть её, если оставить его в другом месте…"
set f_selena_exposed = 1
set f_amulet_bait = 1
set x_hunger = 1
bg bg13_gostinaya_rassveta scroll=0.5 transition=fade transitionMs=650
show alarih neutral
alarih: "Вторая руна — голод. Чем дольше ты носишь браслет, тем слабее собственный свет."
goto m12_letter

scene m12_c_fail
bg bg13_gostinaya_rassveta scroll=0.5 transition=fade transitionMs=650
show alarih serious
"Аларих долго водит камнем над браслетом, но ничего не находит."
alarih: "Обычный браслет. Наверное, я зря волновался."
set f_amulet_track = 1
goto m12_letter

scene m12_letter
bg bg14_spalnya_devochek
hide all
"📍 Спальня девочек, ночь"
bg bg14_spalnya_devochek_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
"Аврора спит, обняв Уголька. Эва сидит у окна с пером и листом пергамента."
"«Мама, здесь всё как в твоих сказках. Лестницы ходят сами, а сова со мной разговаривает. Честно-честно…»"
show eva sad
eva: "(про себя) Про Селену и браслет писать не буду. Мама будет волноваться."
bg bg14_spalnya_devochek_right scroll=0.524 transition=fade transitionMs=650
show lumen neutral
"На подоконник опускается Люмен и терпеливо ждёт, когда письмо будет готово."
"Из учебника выпадает записка, вложенная мамой ещё дома. «Бабушка хранила ленту из шкатулки до самого выпуска. Когда печать повернулась за тобой, я поняла, что пора передать её дальше»."
"Эва разглаживает уголок бумаги. Теперь понятно, почему у мамы так дрожали руки."
"Внизу приписка мамы. «Эту ленту носили хранители обсерватории. Один раз она может принять чужие чары на себя»."
goto m12_letter_menu

scene m12_letter_menu
menu numbered=false title="Что написать маме?"
choice "Правду: «Мне иногда страшно, но у меня есть друзья»"
  set seed = seed + 283
  set dr = dr + 5
  if dr > 100
    set dr = 100
  end
  if dr < 0
    set dr = 0
  end
  "♥ Дружба +5 → {dr}"
  goto m13
choice "Что всё отлично — и сесть за конспекты"
  set seed = seed + 290
  set zn = zn + 5
  if zn > 100
    set zn = 100
  end
  if zn < 0
    set zn = 0
  end
  "✦ Знания +5 → {zn}"
  goto m13
end

scene m13
"❄ Акт II «Запертые двери»"
if f_lumen == 0
  if dr >= 40
    show lumen neutral
    "Загадку совы Эва так и не разгадала. Но однажды ночью Люмен сам прилетает к ней и ведёт в Зал Тысячи свечей — к витражу."
    goto m13_found
  else
    goto m13_lost
  end
end
goto m13_found

scene m13_lost
bg bg07_zal_tysyachi_svechey
hide all
"📍 Зал Тысячи свечей, ночь"
bg bg07_zal_tysyachi_svechey_left scroll=0.476 transition=fade transitionMs=650
show eva scared
"Когда Эва наконец догадывается заглянуть за витраж, ниша уже пуста. Кто-то побывал здесь раньше… На полу лежит фиолетовое перо."
set f_diary_selena = 1
if zn >= 60
  set x_nox = 1
  "Эва по памяти восстанавливает строку о Ноксе. Он не позволил запереть звезду в одном роду."
end
goto m14

scene m13_found
bg bg07_zal_tysyachi_svechey
hide all
"📍 Зал Тысячи свечей, ночь"
bg bg07_zal_tysyachi_svechey_left scroll=0.476 transition=fade transitionMs=650
show eva serious
"Зал пуст. Свечи спят под потолком. Лунный свет льётся сквозь витраж, и на полу лежит цветная тень совы со звездой."
show eva neutral
eva: "Люмен сказал: «Ищи за совой со звездой»."
bg bg56_dnevnik_zari
hide all
"Эва касается витража. Под пальцами стекло теплеет, и одна панель беззвучно отходит в сторону. В нише лежит старая книга."
bg bg07_zal_tysyachi_svechey
bg bg07_zal_tysyachi_svechey scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "Руны старше академии… Это дневник Зари — основательницы нашего дома."
bg bg07_zal_tysyachi_svechey_right scroll=0.524 transition=fade transitionMs=650
show avrora surprised
avrora: "Дневник основательницы между окном и стеной. Замку не помешала бы уборка!"
if k2 == 0
  set k2 = 1
  set keys = keys + 1
  "⭐ Найден звёздный ключ! Ключей: {keys} из 5."
end
"По краю страницы бегут слова Зари. «Нокс не крал Сердце. Он вернул нам право спорить с ним». Ниже бумага выскоблена до дыр."
show avrora neutral
avrora: "Кто-то очень хотел, чтобы на слове «крал» мы перестали читать."
set x_nox = 1
hide all
bg bg78_art
"Четыре ключа можно поднять. Пятый — ладонь человека, который сам решает, довериться ли тебе."
bg bg07_zal_tysyachi_svechey
set x_key = 1
if x_ribbon == 0
  "На полях совет хранителей — против чужих чар на миг погаси собственный свет."
end
goto m13_menu

scene m13_menu
if (dr >= 40 || (x_key == 1 && dr >= 35))
  menu numbered=false title="Кто будет расшифровывать дневник?"
  choice "А) Попросить Алариха (при доверии Д ≥ 35)"
    if l13a == 1
      "🔒 Этот путь уже пройден — нужно попробовать по-другому."
      goto m13_menu
    end
    set l13a = 1
    set seed = seed + 297
    goto m13_a
  choice "Б) Расшифровать самой"
    if l13b == 1
      "🔒 Этот путь уже пройден — нужно попробовать по-другому."
      goto m13_menu
    end
    set l13b = 1
    set seed = seed + 304
    goto m13_b
  choice "В) Отнести профессору Лире"
    if l13c == 1
      "🔒 Этот путь уже пройден — нужно попробовать по-другому."
      goto m13_menu
    end
    set l13c = 1
    set seed = seed + 311
    goto m13_c
  end
else
  menu numbered=false title="Кто будет расшифровывать дневник?"
  choice "Б) Расшифровать самой"
    if l13b == 1
      "🔒 Этот путь уже пройден — нужно попробовать по-другому."
      goto m13_menu
    end
    set l13b = 1
    set seed = seed + 304
    goto m13_b
  choice "В) Отнести профессору Лире"
    if l13c == 1
      "🔒 Этот путь уже пройден — нужно попробовать по-другому."
      goto m13_menu
    end
    set l13c = 1
    set seed = seed + 311
    goto m13_c
  end
end

scene m13_a
hide all
bg bg19_art
"В кабинете рун друзья накладывают схему на таблицу древних знаков."
bg bg19_art scroll=0.5 transition=fade transitionMs=650
show alarih shy
alarih: "Мне понадобится семейный рунный словарь. Отец запретил его выносить из дома… но я его всё-таки взял."
bg bg19_art_left scroll=0.476 transition=fade transitionMs=650
show eva surprised
eva: "Ты нарушил правило? Ради нас?"
bg bg19_art scroll=0.5 transition=fade transitionMs=650
show alarih smile
alarih: "Ради дневника. Ну и ради вас. Немного."
"К утру расшифровка готова: «Путь к галерее основателей открывает совиная лестница»."
set f_hint = 1
"На схеме четыре ключа нарисованы чернилами. Контур пятого виден только на просвет. Аларих подкладывает под лист ладонь, и линии сходятся вокруг его пальцев."
alarih: "Здесь нужен кто-то живой. Одному с этой книгой я бы до утра провозился."
goto m14

scene m13_b
bg bg14_spalnya_devochek
hide all
"📍 Спальня девочек, ночь"
bg bg14_spalnya_devochek_left scroll=0.476 transition=fade transitionMs=650
show eva serious
"Эва сидит над дневником три ночи подряд при свете своего огонька. Руны плывут перед глазами. Аврора сопит в соседней кровати."
show eva surprised
eva: "(про себя) Эта руна похожа на «свет», но смотрит не в ту сторону. А если…"
set chance = zn
if charm == 1
  set chance = chance + 10
  set charm = 0
  "🎀 Оберег мамы помогает: +10 %."
end
if potion_clear == 1
  set chance = chance + 10
  set potion_clear = 0
  "🧪 Зелье ясного взгляда помогает: +10 %."
end
if chance < 10
  set chance = 10
end
if chance > 90
  set chance = 90
end
set need = chance
set seed = (seed * 75 + 74) % 65537
set roll = 100 - (seed % 100)
"🎲 Шанс успеха — {chance} %. Успех при броске от 1 до {chance} включительно."
if roll <= need
  "✨ Выпало {roll} — удача!"
  goto m13_b_ok
end
"✖ Выпало {roll} — неудача."
goto m13_b_fail

scene m13_b_ok
bg bg56_dnevnik_zari
hide all
"Эва подносит дневник к зеркалу. Руны в отражении выстраиваются ровными строчками и начинают светиться."
bg bg14_spalnya_devochek
bg bg14_spalnya_devochek_left scroll=0.476 transition=fade transitionMs=650
show eva happy
eva: "Они написаны наоборот! «Путь к галерее основателей открывает совиная лестница»!"
bg bg14_spalnya_devochek_right scroll=0.524 transition=fade transitionMs=650
show avrora neutral
avrora: "(сквозь сон) Ура… совы… пять минут…"
set f_hint = 1
set zn = zn + 5
if zn > 100
  set zn = 100
end
if zn < 0
  set zn = 0
end
"✦ Знания +5 → {zn}"
goto m14

scene m13_b_fail
bg bg14_spalnya_devochek_left scroll=0.476 transition=fade transitionMs=650
show eva sad
"К утру Эва разбирает только обрывки: «…лестница… путь… галерея…». Какая лестница — непонятно."
goto m14

scene m13_c
bg bg15_kabinet_svetloy_magii
hide all
"📍 Кабинет светлой магии"
bg bg15_kabinet_svetloy_magii_right scroll=0.524 transition=fade transitionMs=650
show lira surprised
lira: "Где вы это взяли? Это бесценная реликвия! Я забираю дневник до выяснения. И чтобы ночью — никаких прогулок."
bg bg15_kabinet_svetloy_magii_right scroll=0.524 transition=fade transitionMs=650
show avrora angry
avrora: "(в коридоре) Ты просто отдала ей нашу тайну?!"
set dr = dr - 5
if dr > 100
  set dr = 100
end
if dr < 0
  set dr = 0
end
"♥ Дружба -5 → {dr}"
set f_diary_lira = 1
goto m14

scene m14
set alarich_off = 0
set aurora_off = 0
set with_friends = 1
bg bg13_gostinaya_rassveta
hide all
"📍 Гостиная Дома Рассвета, вечер"
bg bg13_gostinaya_rassveta_right scroll=0.524 transition=fade transitionMs=650
show avrora angry
"За окном метёт снег. Аврора ходит из угла в угол. Аларих не поднимает глаз от книги."
avrora: "Нужно рассказать Лире. Селена что-то затевает, а мы — дети! Пусть взрослые разбираются!"
bg bg13_gostinaya_rassveta scroll=0.5 transition=fade transitionMs=650
show alarih worried
alarih: "А если Лира спросит, почему мы нарушали правила? Отец узнает. Ты не знаешь, какой он."
bg bg13_gostinaya_rassveta_right scroll=0.524 transition=fade transitionMs=650
show avrora angry
avrora: "Ты опять думаешь только о том, что скажет твой отец!"
bg bg13_gostinaya_rassveta scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "А ты опять думаешь, что громко — значит правильно!"
"Уголёк прячется под кресло. Оба смотрят на Эву."
bg bg13_gostinaya_rassveta_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "Вы оба боитесь разного. Но если мы разойдёмся, Селена получит преимущество."
"Из старого словаря Алариха выпадает сложенный вчетверо лист."
bg bg13_gostinaya_rassveta scroll=0.5 transition=fade transitionMs=650
show alarih worried
alarih: "Отец велел сжечь эту страницу. Я выучил её наизусть и всё равно ношу с собой. Думал, пока я знаю больше вас, вы без меня никуда не уйдёте."
bg bg13_gostinaya_rassveta_right scroll=0.524 transition=fade transitionMs=650
show avrora neutral
avrora: "А я видела, как ты её прятал. Три дня ждала, что ты сам скажешь."
avrora: "А ещё на балу я прочитала надпись на конверте Ворона. Помнишь, сова принесла ему письмо от отца? Там было: «Не повторяй ошибку пятого»."
avrora: "Потом я увидела тот же герб на листке Алариха. Я испугалась, что ты решишь, будто они с Вороном что-то замышляют."
bg bg13_gostinaya_rassveta scroll=0.5 transition=fade transitionMs=650
show alarih neutral
alarih: "Я всё твердил, что по правилам нам нельзя читать семейные записи. Так было проще молчать."
goto m14_menu

scene m14_menu
menu numbered=false title="Что сделает Эва?"
choice "А) Поддержать Аврору"
  if l14a == 1
    "🔒 Этот путь уже пройден — нужно попробовать по-другому."
    goto m14_menu
  end
  set l14a = 1
  set seed = seed + 318
  goto m14_a
choice "Б) Поддержать Алариха"
  if l14b == 1
    "🔒 Этот путь уже пройден — нужно попробовать по-другому."
    goto m14_menu
  end
  set l14b = 1
  set seed = seed + 325
  goto m14_b
choice "В) Выслушать обоих"
  if l14c == 1
    "🔒 Этот путь уже пройден — нужно попробовать по-другому."
    goto m14_menu
  end
  set l14c = 1
  set seed = seed + 332
  goto m14_c
end

scene m14_a
bg bg13_gostinaya_rassveta_right scroll=0.524 transition=fade transitionMs=650
show avrora neutral
avrora: "Спасибо, что ты за меня. Тогда я сама пойду к учителям. В башню идите без меня."
set aurora_off = 1
goto m15

scene m14_b
bg bg13_gostinaya_rassveta scroll=0.5 transition=fade transitionMs=650
show alarih neutral
alarih: "Если ты согласна, я останусь проверять словарь. На лестницах придётся обойтись без меня."
set alarich_off = 1
goto m15

scene m14_c
set x_honest = 1
set dr = dr + 10
if dr > 100
  set dr = 100
end
if dr < 0
  set dr = 0
end
"Дружба +10 → {dr}"
"Эва садится между друзьями. Каждый рассказывает свою историю до конца."
goto m14_c_ok

scene m14_c_ok
bg bg13_gostinaya_rassveta_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
"Аврора фыркает, потом смеётся. Аларих закрывает книгу."
bg bg13_gostinaya_rassveta scroll=0.5 transition=fade transitionMs=650
show alarih smile
alarih: "Ладно. Пойдём вместе. Но если нас поймают — я лунатик."

bg bg13_gostinaya_rassveta_right scroll=0.524 transition=fade transitionMs=650
show avrora sad
avrora: "Когда мне страшно, я шучу. Если вы перестанете смеяться, зачем я вам вообще нужна?"
bg bg13_gostinaya_rassveta_left scroll=0.476 transition=fade transitionMs=650
show eva shy
eva: "Вчера ты сидела со мной на лестнице до рассвета. Ни одной шутки. А я впервые за неделю уснула."
"Аларих кладёт лист на стол. На этот раз прямо посередине."

menu numbered=false title="Что пообещать друг другу?"
choice "Не скрывать важное"
  set seed = seed + 811
  set f_truth = 1
  set dr = dr + 10
  if dr > 100
    set dr = 100
  end
  if dr < 0
    set dr = 0
  end
  "Дружба +10 → {dr}"
  goto m15
choice "Дать друг другу время"
  set seed = seed + 818
  "Эва не требует обещаний. Сегодня достаточно того, что они поговорили."
  goto m15
end

scene m15
hide all
bg bg09_art
"За дверью холла пролёты меняются местами. На первой ступени возникает знакомая тень."
bg bg10_labirint_lestnits
hide all
"📍 Холл с парящими лестницами, ночь"
bg bg10_labirint_lestnits_left scroll=0.476 transition=fade transitionMs=650
show eva serious
"Лестницы медленно плывут в лунном свете. Впереди замирают три: на перилах первой вырезаны совы, второй — солнца, третьей — луны."
bg bg10_labirint_lestnits scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "Символы — указатели. Вопрос, куда."
bg bg10_labirint_lestnits_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "В дневнике было… совиная лестница. Кажется."
bg bg10_labirint_lestnits_right scroll=0.524 transition=fade transitionMs=650
show lumen neutral
"Из темноты беззвучно выплывает Люмен и садится на перила."
lumen: "Память — карта, если не забыть её прочитать."
if f_hint == 1
  "💡 Эва помнит подсказку из дневника: «иди по совиной лестнице»."
end
"На каждой ступени проступает маленькая Эва. Одна уезжает с корабля домой, вторая проходит мимо друзей, третья так и не распечатывает конверт."
bg bg10_labirint_lestnits_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "Я ведь этого не делала."
bg bg10_labirint_lestnits_right scroll=0.524 transition=fade transitionMs=650
show lumen neutral
lumen: "Лестницы помнят и те шаги, которые ты не сделала."
if l15b == 1 -> m15_menu
menu numbered=false title="О чём говорит лестница?"
choice "Признать свою ошибку"
  set seed = seed + 811
  if dr < zn
    set dr = dr + 5
    if dr > 100
      set dr = 100
    end
    if dr < 0
      set dr = 0
    end
    "Дружба +5 → {dr}"
  else
    set zn = zn + 5
    if zn > 100
      set zn = 100
    end
    if zn < 0
      set zn = 0
    end
    "Знания +5 → {zn}"
  end
  goto m15_menu
choice "Отрицать ошибку"
  set seed = seed + 818
  set x_resist = 1
  set chance = zn - 10
  if chance < 10
    set chance = 10
  end
  if chance > 90
    set chance = 90
  end
  set seed = (seed * 75 + 74) % 65537
  set roll = 100 - (seed % 100)
  set need = chance
  "🎲 Шанс успеха — {chance} %. Успех при броске от 1 до {chance} включительно."
  if roll <= need
    "Выпало {roll}. Успех! Эва успевает запомнить поворот."
  else
    set f_selena_ahead = 1
    "Выпало {roll}. Неудача! Лестница уводит в тупик. Селена выигрывает время."
  end
  goto m15_menu
end

scene m15_menu
menu numbered=false title="Какую лестницу выбрать?"
choice "А) Совиную"
  set seed = seed + 339
  goto m15_a
choice "Б) Солнечную"
  if l15b == 1
    "🔒 Этот путь уже пройден — нужно попробовать по-другому."
    goto m15_menu
  end
  set l15b = 1
  set seed = seed + 346
  goto m15_b
choice "В) Лунную"
  set seed = seed + 353
  goto m15_c
end

scene m15_a
bg bg10_labirint_lestnits_left scroll=0.476 transition=fade transitionMs=650
show eva happy
"Эва ставит ногу на первую ступеньку. Совиная лестница вздрагивает, будто просыпается, и мягко подхватывает героев."
bg bg10_labirint_lestnits_right scroll=0.524 transition=fade transitionMs=650
show lumen neutral
"Ступени плывут вверх, мимо спящих этажей, мимо окон, за которыми кружится снег. Люмен летит рядом, почти касаясь крылом перил."
bg bg10_labirint_lestnits_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "Ух ты-ы-ы! Почему нам не дают кататься на ней днём?!"
bg bg10_labirint_lestnits scroll=0.5 transition=fade transitionMs=650
show alarih smile
alarih: "Потому что днём она отвозит учеников на уроки. Ночью — туда, куда им нужно на самом деле."
"Лестница останавливается у тяжёлой двери с вырезанной звездой. Северная башня."
goto m16

scene m15_b
bg bg10_labirint_lestnits_left scroll=0.476 transition=fade transitionMs=650
show eva scared
"Солнечная лестница вздрагивает, разворачивается — и стремительно несёт героев вниз."
bg bg07_zal_tysyachi_svechey
hide all
"📍 Зал Тысячи свечей, ночь"
bg bg07_zal_tysyachi_svechey_right scroll=0.524 transition=fade transitionMs=650
show lira surprised
"Лестница останавливается прямо перед профессором Лирой с фонарём в руке."
lira: "Три ученика Рассвета после полуночи. Объяснитесь. Нет, не объясняйтесь. Минус двадцать баллов и замечание."
"↩ Возврат В2: игра возвращается к моменту М13, солнечная лестница и прошлые выборы закрыты."
set remarks = remarks + 1
"⚠ Замечание! Всего замечаний: {remarks} из 3."
if remarks >= 3 -> k6
goto m13

scene m15_c
bg bg39_zimniy_sad
hide all
"📍 Зимний сад"
bg bg39_zimniy_sad_left scroll=0.476 transition=fade transitionMs=650
show eva sad
"Лунная лестница уводит в зимний сад под стеклянным куполом. Здесь красиво и тихо, но выход в башню — через весь замок."
"Когда герои добираются до Северной башни, на снегу у входа уже видны чужие следы."
set f_selena_ahead = 1
goto m16

scene m16
bg bg41_galereya_osnovateley
hide all
"📍 Галерея основателей в Северной башне"

"У дальней стены пять золотых рам. Зелёная, белая, чёрная и синяя мантии — как на гравюре. А справа от них темнеет ещё один холст."
bg blackframe
hide all
"Пятый портрет залит чёрной краской так густо, что под ней ничего не разглядеть."
bg bg57_portret_zarya
hide all
"Портреты один за другим открывают глаза. Первой просыпается светловолосая волшебница в бело-золотой мантии."
"Заря: «Дитя Рассвета. Я ждала тебя сто лет. Запомни: Сердце питается не силой, а светом учеников.»"
bg blackframe
show eva serious
eva: "Если основателей было пятеро, почему закрасили портрет одного из них?"
bg blackframe
hide all
"Из-под чёрной краски на пятом портрете доносится тихий шёпот."
"Голос из-под краски: «Они надеялись, что вместе с портретом забудут и наш спор.»"
bg bg58_portret_polnoch
hide all
"Седой маг в чёрной мантии переводит взгляд со свитка на Эву. Это Полночь, третий слева."
"Полночь: «Не слушайте закрашенных. Если ищете путь вниз — у меня есть карта подземелья. Слушайте меня.»"
bg blackframe
"Под слоем краски что-то шуршит. На нижнем краю рамы дрожит золотая звезда."
show eva neutral
eva: "Он слышит нас даже под краской."
hide all
bg blackframe
"На раме та же звезда, что на остальных четырёх. Ни имени, ни даты."
"Голос из-под краски: «Я Нокс, пятый основатель. Хочешь услышать, что произошло на самом деле?»"


set x_frame = 1
goto m16_menu

scene m16_menu
menu numbered=false title="Кого выслушать?"
choice "А) Осторожно снять краску с пятого портрета"
  if l16a == 1
    "🔒 Этот путь уже пройден — нужно попробовать по-другому."
    goto m16_menu
  end
  set l16a = 1
  set seed = seed + 360
  goto m16_a
choice "Б) Выслушать Полночь"
  if l16b == 1
    "🔒 Этот путь уже пройден — нужно попробовать по-другому."
    goto m16_menu
  end
  set l16b = 1
  set seed = seed + 367
  goto m16_b
choice "В) Уйти: в коридоре слышны шаги"
  if l16c == 1
    "🔒 Этот путь уже пройден — нужно попробовать по-другому."
    goto m16_menu
  end
  set l16c = 1
  set seed = seed + 374
  goto m16_c
end

scene m16_a
bg blackframe
hide all
"Аврора греет краску ладонью, Эва смывает её светом. Краска медленно размягчается."
bg bg59_portret_noks
hide all
"Под чёрным слоем проступает грустный маг в тёмно-фиолетовой мантии с узором затмения. Краска сходит не до конца, но лицо уже видно."
"Нокс: «Когда мы строили Академию, я спорил с остальными. Я хотел, чтобы Академия учила только детей знатных родов. Друзья не согласились, и я ушёл сам.»"
"Нокс: «Потом я понял, как ошибался, и отказался от права моего рода распоряжаться Сердцем. Но мои потомки думают, что меня изгнали. Передай им это письмо. Пусть не повторяют моей ошибки.»"
"Из рамы выпадает свёрнутый пергамент."
set f_letter = 1
if k3 == 0
  set k3 = 1
  set keys = keys + 1
  "⭐ Найден звёздный ключ! Ключей: {keys} из 5."
end
"Нокс: «Если на стене останется только твоё имя, а друзья так и будут стоять в тени, согласишься стать спасительницей?»"
"Эва пробует отойти. Покрытая лаком поверхность отражает только её. Тогда она протирает рукавом ещё два маленьких окошка."

menu numbered=false title="Принять славу одной?"
choice "Нет, спросите нас троих"
  set seed = seed + 811
  set x_selfless = 1
  set dr = dr + 5
  if dr > 100
    set dr = 100
  end
  if dr < 0
    set dr = 0
  end
  "Дружба +5 → {dr}"
  goto m16_father
choice "Да, я отвечу за всё"
  set seed = seed + 818
  set x_glory = 1
  set zn = zn + 5
  if zn > 100
    set zn = 100
  end
  if zn < 0
    set zn = 0
  end
  "Знания +5 → {zn}"
  goto m16_father
end

scene m16_b
bg bg58_portret_polnoch
hide all
"Полночь: «Вот. Подземелье под озером, все ходы и двери. Учитесь, пока я добрый.»"
bg bg41_galereya_osnovateley
bg bg41_galereya_osnovateley scroll=0.5 transition=fade transitionMs=650
show alarih smile
"Из рамы на пол падает карта. Аларих разворачивает её — линии светятся."
set f_map = 1
set zn = zn + 5
if zn > 100
  set zn = 100
end
if zn < 0
  set zn = 0
end
"✦ Знания +5 → {zn}"
if k3 == 0
  set k3 = 1
  set keys = keys + 1
  "⭐ Найден звёздный ключ! Ключей: {keys} из 5."
end
goto m16_father

scene m16_c
show eva scared
"В коридоре звучат лёгкие шаги и шорох длинной мантии. Эва гасит огонёк."
show avrora surprised
avrora: "(шёпотом) Кто-то идёт!"
"Друзья прячутся за тяжёлой портьерой. Мимо, не оглядываясь, проходит высокая фигура. Пахнет фиалками и свечным воском. Шаги затихают у портретов."
show eva serious
"Пока незнакомка стоит спиной, друзья на цыпочках выскальзывают на лестницу."
show alarih serious
alarih: "Мы ничего не узнали. Но и нас никто не видел. Иногда это тоже победа."
goto m16_father

scene m16_father
if seen_father == 1 -> m17
set seen_father = 1
bg bg13_gostinaya_rassveta
hide all
"📍 Гостиная Дома Рассвета, утро"
bg bg13_gostinaya_rassveta scroll=0.5 transition=fade transitionMs=650
show alarih worried
"За завтраком к Алариху подлетает строгая серая сова и роняет конверт с печатью Магического совета. Аларих читает и бледнеет."
bg bg13_gostinaya_rassveta_right scroll=0.524 transition=fade transitionMs=650
show avrora surprised
avrora: "Что там? Тебя что, повысили до министра?"
bg bg13_gostinaya_rassveta scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "Отец пишет: «Надеюсь, ты не тратишь время на глупости и сомнительную компанию»."
bg bg13_gostinaya_rassveta_left scroll=0.476 transition=fade transitionMs=650
show eva shy
eva: "Сомнительная компания — это мы?"
bg bg13_gostinaya_rassveta scroll=0.5 transition=fade transitionMs=650
show alarih shy
alarih: "Похоже на то."
goto m16_father_menu

scene m16_father_menu
menu numbered=false title="Что сказать Алариху?"
choice "«Мы не глупости. Ты сам выбираешь, с кем дружить»"
  set seed = seed + 381
  set dr = dr + 5
  if dr > 100
    set dr = 100
  end
  if dr < 0
    set dr = 0
  end
  "♥ Дружба +5 → {dr}"
  goto m17
choice "«Давай подтянем тебя по всем предметам»"
  set seed = seed + 388
  set zn = zn + 5
  if zn > 100
    set zn = 100
  end
  if zn < 0
    set zn = 0
  end
  "✦ Знания +5 → {zn}"
  goto m17
end

scene m17
bg bg42_vhod_v_podzemele
hide all
"📍 Коридор у входа в подземелье"
bg bg42_vhod_v_podzemele_left scroll=0.476 transition=fade transitionMs=650
show eva serious
"На каменных ступенях блестят крупинки звёздной пыли. Следы ведут к окованной двери."
bg bg42_vhod_v_podzemele_right scroll=0.524 transition=fade transitionMs=650
show avrora angry
avrora: "Морок. Ночью с фонарём, пыль, подземелье — всё сходится!"
bg bg42_vhod_v_podzemele scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "Слишком хорошо сходится. Это не доказательство."
bg bg42_vhod_v_podzemele_right scroll=0.524 transition=fade transitionMs=650
show morok strict
"За спиной раздаются шаги. Из темноты выходит профессор Морок."
morok: "Как трогательно. Ученики научились шептаться у моей двери."
"Дорожка пыли у порога раздваивается. Одна половина уходит под дверь, другая ползёт вверх по трещине в кладке. Где оседает пыль, там смыкаются края камня."
bg bg42_vhod_v_podzemele scroll=0.5 transition=fade transitionMs=650
show alarih neutral
alarih: "Если он всё забирает, зачем возвращать половину в стену?"
goto m17_menu

scene m17_menu
if (f_morok_step >= 1 || dr >= 50)
  menu numbered=false title="Как поступить?"
  choice "А) Пойти к ректору и обвинить Морока"
    if l17a == 1
      "🔒 Этот путь уже пройден — нужно попробовать по-другому."
      goto m17_menu
    end
    set l17a = 1
    set seed = seed + 395
    goto m17_a
  choice "Б) Проследить, куда он пойдёт"
    set seed = seed + 402
    goto m17_b
  choice "В) Поговорить с ним прямо"
    set seed = seed + 409
    goto m17_c
  end
else
  menu numbered=false title="Как поступить?"
  choice "А) Пойти к ректору и обвинить Морока"
    if l17a == 1
      "🔒 Этот путь уже пройден — нужно попробовать по-другому."
      goto m17_menu
    end
    set l17a = 1
    set seed = seed + 395
    goto m17_a
  choice "Б) Проследить, куда он пойдёт"
    set seed = seed + 402
    goto m17_b
  end
end

scene m17_a
bg bg25_kabinet_rektora
hide all
"📍 Кабинет ректора"
bg bg25_kabinet_rektora_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "Профессор Орион, мы думаем, что профессор Морок крадёт звёздную пыль!"
set x_blocked = 1
set f_morok_trust = 0
bg bg25_kabinet_rektora_right scroll=0.524 transition=fade transitionMs=650
show orion serious
"Ректор долго молчит."
orion: "Профессор Морок действует по моему поручению. Обвинять человека без доказательств — тяжёлый поступок, Эва. Подумайте ещё."
"↩ Возврат В3: игра возвращается к моменту М16, этот вариант и прошлый выбор в М16 закрыты."
set zn = zn - 5
if zn > 100
  set zn = 100
end
if zn < 0
  set zn = 0
end
"✦ Знания -5 → {zn}"
set remarks = remarks + 1
"⚠ Замечание! Всего замечаний: {remarks} из 3."
if remarks >= 3 -> k6
goto m16

scene m17_b
bg bg42_vhod_v_podzemele_right scroll=0.524 transition=fade transitionMs=650
show morok surprised
"Морок отпирает дверь и спускается. Друзья крадутся следом… и упираются прямо в него."
morok: "Плохо крадётесь. Раз уж пришли — идите за мной."
goto m18

scene m17_c
bg bg42_vhod_v_podzemele_left scroll=0.476 transition=fade transitionMs=650
show eva light
eva: "Профессор, мы видели вас ночью со звёздной пылью. Мы не хотим вас обвинять. Мы хотим понять."
bg bg42_vhod_v_podzemele_right scroll=0.524 transition=fade transitionMs=650
show morok neutral
morok: "Хм. Честность. Редкое качество. Идите за мной."
if x_blocked == 0
  set f_morok_trust = 1
  set zn = zn + 5
  if zn > 100
    set zn = 100
  end
  if zn < 0
    set zn = 0
  end
  "Знания +5 → {zn}"
  "Эва показывает след на стене. Морок протягивает ей фонарь."
end
goto m18

scene m18
bg bg91_cellar
hide all
"📍 Тайная комната в подземелье"
bg bg91_cellar_right scroll=0.524 transition=fade transitionMs=650
show morok neutral
"Морок ставит фонарь рядом с колбой. Звёздная пыль в ней мерцает и гаснет на глазах."
morok: "Под академией есть Сердце. Оно слабеет. Я трачу пыль, чтобы оно не погасло до Ночи звездопада."
bg bg91_cellar_left scroll=0.476 transition=fade transitionMs=650
show eva surprised
eva: "Значит, это не вы её крадёте…"
bg bg91_cellar_right scroll=0.524 transition=fade transitionMs=650
show morok strict
morok: "Её крадёт кто-то ещё. Тот, кто думает, что сможет Сердцем управлять."
bg bg91_cellar_right scroll=0.524 transition=fade transitionMs=650
show avrora angry
avrora: "Можно было начать с этого, а не ловить детей в подземельях."
bg bg91_cellar_right scroll=0.524 transition=fade transitionMs=650
show morok smile
morok: "Можно было не лазить по подземельям."
morok: "Я брал пыль без записи. Часть шла в колбу, остальное — в трещины печати. Этого хватало до прошлой весны."
hide all
bg journals
"Морок кладёт рядом два журнала, открытых на одной и той же неделе. Красная линия в верхнем журнале показывает баллы за личное первенство. Золотая в нижнем — сколько света осталось в Сердце."
"Эва сверяет даты. В день, когда ученики поставили рекорд, света в Сердце стало вдвое меньше."
bg bg91_cellar
bg bg91_cellar_right scroll=0.524 transition=fade transitionMs=650
show morok strict
morok: "С тех пор как за подсказку стали снимать очки, в классе стоит идеальная тишина. И каждую неделю мне нужна лишняя ложка пыли."
menu numbered=false title="Как отнестись к двум журналам?"
choice "Поделиться выводом с друзьями"
  set seed = seed + 811
  set x_cause = 1
  set dr = dr + 5
  if dr > 100
    set dr = 100
  end
  if dr < 0
    set dr = 0
  end
  "Дружба +5 → {dr}"
  bg bg91_cellar_left scroll=0.476 transition=fade transitionMs=650
  show eva neutral
  eva: "Когда мы перестали помогать, свет начал гаснуть."
  goto m18_menu
choice "Проверить расчёты и поспорить"
  set seed = seed + 818
  set zn = zn + 5
  if zn > 100
    set zn = 100
  end
  if zn < 0
    set zn = 0
  end
  "Знания +5 → {zn}"
  goto m18_menu
end

scene m18_menu
menu numbered=false title="Сколько рассказать Мороку?"
choice "А) Рассказать всё: про браслет, дневник и Селену"
  set seed = seed + 416
  goto m18_a
choice "Б) Рассказать только часть"
  set seed = seed + 423
  goto m18_b
choice "В) Сказать: «Мы просто гуляли»"
  set seed = seed + 430
  goto m18_c
end

scene m18_a
bg bg91_cellar_right scroll=0.524 transition=fade transitionMs=650
show morok neutral
if x_blocked == 0
  morok: "За честность я отвечу честностью. Больше у меня ничего не осталось."
  set f_morok_trust = 1
  set potion_star = 1
  hide all
  bg bg71_art
  "Последний запас света в колбе может поддержать одного друга в ритуале."
else
  show morok neutral
  morok: "После твоего обвинения я передал запас ректору. Больше помочь не могу."
end
goto m19

scene m18_b
bg bg91_cellar_left scroll=0.476 transition=fade transitionMs=650
show eva shy
eva: "Мы видели, как кто-то ходит к озеру по ночам. И нашли старый дневник. Больше ничего."
bg bg91_cellar_right scroll=0.524 transition=fade transitionMs=650
show morok strict
"Морок долго смотрит на неё поверх колбы. Пыль внутри тихо гаснет."
morok: "Вы что-то недоговариваете. Это заметно — у вас уши краснеют, мисс Эва."
bg bg91_cellar_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "(шёпотом) Правда краснеют."
bg bg91_cellar_right scroll=0.524 transition=fade transitionMs=650
show morok neutral
morok: "Ладно. Я не буду тянуть из вас правду клещами. Если понадобится помощь — позовёте. Но не тяните слишком долго."
set f_morok_part = 1
goto m19

scene m18_c
bg bg91_cellar_left scroll=0.476 transition=fade transitionMs=650
show eva shy
eva: "Мы… просто гуляли."
bg bg91_cellar_right scroll=0.524 transition=fade transitionMs=650
show morok strict
morok: "Гуляли. В подземелье. В полночь. Мимо трёх запертых дверей."
bg bg91_cellar scroll=0.5 transition=fade transitionMs=650
show alarih shy
alarih: "Мы очень любим гулять."
bg bg91_cellar_right scroll=0.524 transition=fade transitionMs=650
show morok strict
morok: "Спать. Немедленно. Минус пятнадцать баллов Рассвету. И если я ещё раз увижу вас здесь — будете чистить котлы до конца года."
"Друзья поднимаются по лестнице. За спиной Морок что-то бормочет и снова склоняется над гаснущей колбой."
set zn = zn - 5
if zn > 100
  set zn = 100
end
if zn < 0
  set zn = 0
end
"✦ Знания -5 → {zn}"
goto m19

scene m19
bg bg23_biblioteka
hide all
"📍 Библиотека перед экзаменами"
bg bg23_biblioteka_left scroll=0.476 transition=fade transitionMs=650
show eva sad
"До экзаменов неделя. Эва смотрит на свой кристалл — он едва светится."
show eva sad
eva: "Если провалю, стипендии не будет. И меня отправят домой."
bg bg23_biblioteka scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "Тогда готовимся. По плану. У меня есть расписание на каждый день."
bg bg23_biblioteka_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "А я могу погонять тебя по заклинаниям. На практике всё запоминается лучше!"
goto m19_menu

scene m19_menu
menu numbered=false title="Как готовиться к экзаменам?"
choice "А) Заниматься в библиотеке с Аларихом"
  set seed = seed + 437
  goto m19_a
choice "Б) Тренировать заклинания с Авророй"
  set seed = seed + 444
  goto m19_b
choice "В) Забросить учёбу ради расследования"
  set seed = seed + 451
  goto m19_c
end

scene m19_a
bg bg23_biblioteka
hide all
"📍 Библиотека, подготовка к экзаменам"
bg bg23_biblioteka_right scroll=0.524 transition=fade transitionMs=650
show pero smile
"Каждый день после уроков Эва и Аларих занимают стол у окна. К концу недели мадам Квилл уже сама оставляет для них стопку задачников."
bg bg23_biblioteka scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "Повтори: какие три правила светлой магии?"
bg bg23_biblioteka_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "Не командовать светом. Не бояться света. Делиться светом."
bg bg23_biblioteka scroll=0.5 transition=fade transitionMs=650
show alarih smile
alarih: "Идеально. А теперь ещё сорок восемь вопросов."
bg bg23_biblioteka_left scroll=0.476 transition=fade transitionMs=650
show eva shy
"На пятый день Аларих засыпает лицом в учебнике. Эва укрывает его своим плащом и продолжает читать."
set zn = zn + 15
if zn > 100
  set zn = 100
end
if zn < 0
  set zn = 0
end
"✦ Знания +15 → {zn}"
set dr = dr + 5
if dr > 100
  set dr = 100
end
if dr < 0
  set dr = 0
end
"♥ Дружба +5 → {dr}"
goto m19_exam

scene m19_b
bg bg29_dvor_zima
hide all
"📍 Внутренний двор зимой"
bg bg29_dvor_zima_right scroll=0.524 transition=fade transitionMs=650
show avrora snow_laugh
"Девочки тренируются среди сугробов. Огоньки Эвы кружат вместе с искрами Авроры, и снег вокруг тает кругами."
show avrora snow_laugh
avrora: "Не думай о книжке! Думай о том, что хочешь показать. Свет — это как смех: если думать, как смеяться, не получится."
bg bg29_dvor_zima_left scroll=0.476 transition=fade transitionMs=650
show eva snow_scared
eva: "А если я опять рассыплюсь искрами?"
bg bg29_dvor_zima_right scroll=0.524 transition=fade transitionMs=650
show avrora snow_laugh
avrora: "Тогда мы сделаем из искр снеговика. Огненного. Пробуй!"
bg bg29_dvor_zima_left scroll=0.476 transition=fade transitionMs=650
show eva snow_happy
"Огонёк Эвы послушно взлетает и выписывает в воздухе сову. Аврора визжит от восторга."
set zn = zn + 10
if zn > 100
  set zn = 100
end
if zn < 0
  set zn = 0
end
"✦ Знания +10 → {zn}"
set dr = dr + 10
if dr > 100
  set dr = 100
end
if dr < 0
  set dr = 0
end
"♥ Дружба +10 → {dr}"
goto m19_exam

scene m19_c
bg bg38_bereg_ozera
hide all
"📍 Берег озера, ночь"
bg bg38_bereg_ozera_left scroll=0.476 transition=fade transitionMs=650
show eva serious
"Эва одна обходит берег и находит под корнями старой ивы каменные ступени, уходящие под воду."
set zn = zn - 10
if zn > 100
  set zn = 100
end
if zn < 0
  set zn = 0
end
"✦ Знания -10 → {zn}"
set f_dungeon = 1
goto m19_exam

scene m19_exam
bg bg15_kabinet_svetloy_magii
hide all
"📍 Экзамен по светлой магии"
bg bg15_kabinet_svetloy_magii_right scroll=0.524 transition=fade transitionMs=650
show lira neutral
lira: "Мисс Эва. Создайте три огонька и заставьте их сложиться в созвездие."
set chance = zn
if charm == 1
  set chance = chance + 10
  set charm = 0
  "🎀 Оберег мамы помогает: +10 %."
end
if potion_clear == 1
  set chance = chance + 10
  set potion_clear = 0
  "🧪 Зелье ясного взгляда помогает: +10 %."
end
if chance < 10
  set chance = 10
end
if chance > 90
  set chance = 90
end
set need = chance
set seed = (seed * 75 + 74) % 65537
set roll = 100 - (seed % 100)
"🎲 Шанс успеха — {chance} %. Успех при броске от 1 до {chance} включительно."
if roll <= need
  "✨ Выпало {roll} — удача!"
  goto m19_exam_ok
end
"✖ Выпало {roll} — неудача."
goto m19_exam_fail

scene m19_exam_ok
bg bg15_kabinet_svetloy_magii_left scroll=0.476 transition=fade transitionMs=650
show eva happy
"Огоньки складываются в Сову. Ученический кристалл вспыхивает ярким золотом."
bg bg15_kabinet_svetloy_magii_right scroll=0.524 transition=fade transitionMs=650
show lira smile
lira: "Отлично. Я в вас не сомневалась."
set zn = zn + 10
if zn > 100
  set zn = 100
end
if zn < 0
  set zn = 0
end
"✦ Знания +10 → {zn}"
"За тремя огоньками Эвы вспыхивает четвёртый. Он дрожит в такт огоньку на кончике палочки Лиры. Там, где лучи пересекаются, возникает пятая точка."
show lira neutral
lira: "Я всего лишь хотела подсветить тебе стол."
bg bg15_kabinet_svetloy_magii_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "Можно я нарисую в ответе и вашу руку?"
set x_point = 1
goto m19_end

scene m19_exam_fail
bg bg15_kabinet_svetloy_magii_right scroll=0.524 transition=fade transitionMs=650
show lira surprised
"Огоньки рассыпаются. Лира качает головой."
lira: "Мисс Эва, ваша стипендия под угрозой. Мне жаль."
set zn = zn - 5
if zn > 100
  set zn = 100
end
if zn < 0
  set zn = 0
end
"✦ Знания -5 → {zn}"
if dr >= 50
  bg bg15_kabinet_svetloy_magii_right scroll=0.524 transition=fade transitionMs=650
  show avrora laugh
  "Вечером Аврора и Аларих находят Эву в гостиной и до ночи не дают ей грустить."
  avrora: "Одна оценка — это не вся ты. Завтра будем учиться вместе."
  set dr = dr + 5
  if dr > 100
    set dr = 100
  end
  if dr < 0
    set dr = 0
  end
  "♥ Дружба +5 → {dr}"
end
"Когда Лира тянется к погасшим огням, кристалл на миг вспыхивает. Он слышит и чужую магию."
goto m19_end

scene m19_end
if zn < 20 -> k6
"✦ Знания: {zn}   ♥ Дружба: {dr}   ⭐ Ключи: {keys}   ⚠ Замечания: {remarks}"
goto m20

scene m20
bg bg29_dvor_zima
hide all
"📍 Внутренний двор зимой"
bg bg29_dvor_zima_left scroll=0.476 transition=fade transitionMs=650
show eva snow_sad
"Каникулы. Ученики разъезжаются по домам. Эва смотрит, как отплывает «Альбатрос»."
show eva snow_sad
eva: "Дорога домой слишком дорогая. Ничего. Напишу маме длинное письмо."
bg bg29_dvor_zima_right scroll=0.524 transition=fade transitionMs=650
show avrora snow_laugh
avrora: "Эй! А поехали ко мне? У нас пятеро детей, шестую никто и не заметит!"
goto m20_menu

scene m20_menu
menu numbered=false title="Где Эва проведёт каникулы?"
choice "А) Поехать в гости к Авроре"
  set seed = seed + 458
  goto m20_a
choice "Б) Остаться в академии"
  set seed = seed + 465
  goto m20_b
choice "В) Помогать мастеру Бору в лесу"
  set seed = seed + 472
  goto m20_c
end

scene m20_a
bg bg40_dom_avrory
hide all
"📍 Дом Авроры"
bg bg40_dom_avrory_left scroll=0.476 transition=fade transitionMs=650
show eva happy
"Шумная гостиная, ёлка со звёздами, носки на камине, повсюду младшие братья и сёстры."
bg bg40_dom_avrory_right scroll=0.524 transition=fade transitionMs=650
show agata neutral
"У камина в кресле сидит бабушка Агата с толстой книгой."
agata: "Значит, ты та самая девочка, от которой погасли свечи? Садись. Расскажу то, чего нет в учебниках."
agata: "Основателей было пятеро. Пятый, Нокс, исчез, и его имя перестали произносить. А Ночь звездопада наступит в первое полнолуние весны."
bg bg40_dom_avrory_left scroll=0.476 transition=fade transitionMs=650
show eva surprised
eva: "Через три месяца…"
set dr = dr + 10
if dr > 100
  set dr = 100
end
if dr < 0
  set dr = 0
end
"♥ Дружба +10 → {dr}"
set f_date = 1
hide all
bg agataSketch
"Агата раскрывает альбом с зарисовками из старой галереи. На пожелтевшем листе Нокс протягивает ладонь к звезде."
bg bg40_dom_avrory
bg bg40_dom_avrory_right scroll=0.524 transition=fade transitionMs=650
show agata neutral
agata: "Оригинал я видела ещё до того, как его закрасили. У остальных в руках посохи. А у него?"
set x_legend = 1
agata: "Видишь открытую ладонь Нокса? Он хотел, чтобы у звезды не было хозяина."
goto m20_back

scene m20_b
bg bg92_winter_hall
hide all
"📍 Пустой Зал Тысячи свечей"
bg bg92_winter_hall_right scroll=0.524 transition=fade transitionMs=650
show voron lost
"Замок звучит иначе, когда все разъехались. За пустым столом сидит Ворон и ковыряет пирог."
bg bg92_winter_hall_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "Тебя тоже не забрали?"
if x_distrust == 0 && f_sprout == 1 && f_voron_enemy == 0
  goto m20_b_ally
end
bg bg92_winter_hall_right scroll=0.524 transition=fade transitionMs=650
show voron neutral
"Ворон молча уходит. Позже Эва видит, как он несёт мешочек к кабинету Селены."
goto m20_back

scene m20_b_ally
bg bg92_winter_hall_right scroll=0.524 transition=fade transitionMs=650
show voron lost
voron: "Не забрали. Слушай… Селена просит меня носить ей что-то из кладовой Морока. Я думал, это для уроков. Теперь не уверен."
bg bg92_winter_hall_left scroll=0.476 transition=fade transitionMs=650
show eva light
eva: "Тогда давай выясним вместе."
set f_voron_ally = 1
"🤝 Ворон — союзник."
bg bg92_winter_hall_right scroll=0.524 transition=fade transitionMs=650
show voron neutral
voron: "Селена просила записывать, рядом с кем твой камень горит ярче. Я три недели писал ей одно и то же имя."
bg bg92_winter_hall_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "Чьё?"
bg bg92_winter_hall_right scroll=0.524 transition=fade transitionMs=650
show voron neutral
voron: "Своё. Не очень хотелось сдавать твоих друзей."
set x_witness = 1
voron: "Я ещё носил ей пустые флаконы. Думал, она ищет следы Сердца. А она искала тебя."
goto m20_back

scene m20_c
bg bg34_hizhina_vnutri
hide all
"📍 Хижина Бора"
bg bg34_hizhina_vnutri_right scroll=0.524 transition=fade transitionMs=650
show iskra neutral
"Эва помогает Бору кормить зверей. Оленёнок Искра подрос и ходит за ней по пятам."
bg bg34_hizhina_vnutri_right scroll=0.524 transition=fade transitionMs=650
show bor neutral
bor: "Иногда достаточно просто не бросать кого-то. Звери это помнят. И совы тоже."
bg bg34_hizhina_vnutri_right scroll=0.524 transition=fade transitionMs=650
show lumen glow
"На окно садится Люмен и долго смотрит на Эву."
set f_lumen = 1
lumen: "Отклик, подойди ближе."
bg bg34_hizhina_vnutri_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "Это ты меня так назвал?"
bg bg34_hizhina_vnutri_right scroll=0.524 transition=fade transitionMs=650
show lumen neutral
lumen: "Ты слышишь чужой свет и отвечаешь ему. У старых мастеров для этого было отдельное слово."
set x_echo = 1
lumen: "Письмо было зовом Сердца. Ему нужен тот, кто умеет соединять разный свет."
goto m20_back

scene m20_back
if x_legend == 0 && zn >= 60
  set x_legend = 1
  hide all
  bg bg23_biblioteka
  "В последний день каникул Аврора зовёт Эву в архив при библиотеке. Её бабушка Агата когда-то передала туда альбом зарисовок."
  show avrora neutral
  avrora: "Бабушка успела срисовать пятый портрет до того, как его замазали. Вот, смотри!"
  hide all
  bg agataSketch
  "На рисунке Агаты Нокс протягивает пустую ладонь к звезде. Эва вспоминает слова Зари и понемногу понимает, почему Нокс отказался владеть Сердцем."
end
bg bg30_dvor_vesna
hide all
"📍 Внутренний двор, первый день весны"
bg bg30_dvor_vesna_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
"Снег тает, во дворе пахнет мокрой землёй. «Альбатрос» привозит учеников обратно. Аврора первой спрыгивает с трапа."
show avrora laugh
avrora: "Эва! Бабушка передала тебе пирог! Он немного поджарен. Уголёк тоже передал привет."
bg bg30_dvor_vesna scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "(подходит с книгой) До Ночи звездопада осталось меньше месяца. Я посчитал. Трижды."
bg bg30_dvor_vesna_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "Значит, времени на ошибки больше нет."
goto m20_back_menu

scene m20_back_menu
menu numbered=false title="С чего начать?"
choice "Съесть пирог всем вместе и рассказать о каникулах"
  set seed = seed + 479
  set dr = dr + 5
  if dr > 100
    set dr = 100
  end
  if dr < 0
    set dr = 0
  end
  "♥ Дружба +5 → {dr}"
  goto m21
choice "Сразу сесть за план и повторять руны"
  set seed = seed + 486
  set zn = zn + 5
  if zn > 100
    set zn = 100
  end
  if zn < 0
    set zn = 0
  end
  "✦ Знания +5 → {zn}"
  goto m21
end

scene m21
"🌸 Акт III «Тень затмения»"
bg bg07_zal_tysyachi_svechey
hide all
"📍 Зал Тысячи свечей, завтрак"
bg bg07_zal_tysyachi_svechey_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
"Весеннее утро. Свечи под потолком горят бледно — днём им скучно. Ученики шумно завтракают."
"За столом Дома Корней пустует одно место. Две девочки в зелёной форме перешёптываются и озираются на двери."
bg bg07_zal_tysyachi_svechey_right scroll=0.524 transition=fade transitionMs=650
show avrora surprised
avrora: "Эва… где Мия? Она никогда не пропускает завтрак. Никогда! Она даже Угольку всегда оставляет корочку."
bg bg60_lili_risunok
hide all
"Эва подходит к столу Корней. На месте Мии лежит недорисованный рисунок дерева и опрокинутый горшочек с ростком."
bg bg07_zal_tysyachi_svechey
bg bg07_zal_tysyachi_svechey_left scroll=0.476 transition=fade transitionMs=650
show eva scared
eva: "Её рисунок… и росток. Она бы его так не оставила."
bg bg07_zal_tysyachi_svechey scroll=0.5 transition=fade transitionMs=650
show alarih worried
"Аларих возвращается от девочек из Корней."
alarih: "Они говорят, вчера вечером профессор Селена попросила Мию отнести письмо мастеру Бору. Через Лунный лес. На закате."
bg bg07_zal_tysyachi_svechey_left scroll=0.476 transition=fade transitionMs=650
show eva scared
eva: "Зачем отправлять первокурсницу одну в лес на ночь глядя?"
bg bg07_zal_tysyachi_svechey_right scroll=0.524 transition=fade transitionMs=650
show avrora angry
avrora: "А Бор вчера весь вечер был в теплицах, я сама видела! Значит, письмо он так и не получил!"
if f_voron_ally == 1
  bg bg07_zal_tysyachi_svechey_right scroll=0.524 transition=fade transitionMs=650
  show voron neutral
  "Он подходит к столу Рассвета, не обращая внимания на удивлённые взгляды."
  voron: "Потому что, пока все ищут Мию в лесу, никто не смотрит на озеро. Селена вчера спрашивала у меня, когда учителя дежурят у подземелья."
  bg bg07_zal_tysyachi_svechey scroll=0.5 transition=fade transitionMs=650
  show alarih serious
  alarih: "Она отвлекает учителей. До Ночи звездопада — три дня."
end
"Листья ростка поворачиваются к озеру, хотя окно на другой стороне. Их тени ложатся на рисунок Мии. Несколько зелёных жилок соединяют дорожки в карту."
bg bg07_zal_tysyachi_svechey_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "Вот она, старая ива. Мия обвела её трижды."
hide all
bg bg73_art
"Жилки листа и тропинки на бумаге складываются в один рисунок."
bg bg07_zal_tysyachi_svechey
menu numbered=false title="Куда показывает росток?"
choice "Наложить лист на рисунок"
  set seed = seed + 811
  set zn = zn + 5
  if zn > 100
    set zn = 100
  end
  if zn < 0
    set zn = 0
  end
  "Знания +5 → {zn}"
  set x_leaf = 1
  goto m21_menu
choice "Доверить поиски Алариху"
  set seed = seed + 818
  if zn >= 50
    set x_leaf = 1
    bg bg07_zal_tysyachi_svechey scroll=0.5 transition=fade transitionMs=650
    show alarih neutral
    alarih: "Вот короткий путь к иве."
  else
    "Контуры слишком смутные. Придётся искать на месте."
  end
  goto m21_menu
end

scene m21_menu
if (f_voron_ally == 1)
  menu numbered=false title="Что делать?"
  choice "А) Сразу идти искать Мию втроём"
    set seed = seed + 493
    goto m21_a
  choice "Б) Бежать к учителям и рассказать всё"
    set seed = seed + 500
    goto m21_b
  choice "В) Позвать с собой Ворона"
    set seed = seed + 507
    goto m21_c
  end
else
  menu numbered=false title="Что делать?"
  choice "А) Сразу идти искать Мию втроём"
    set seed = seed + 493
    goto m21_a
  choice "Б) Бежать к учителям и рассказать всё"
    set seed = seed + 500
    goto m21_b
  end
end

scene m21_a
bg bg07_zal_tysyachi_svechey_left scroll=0.476 transition=fade transitionMs=650
show eva light
eva: "Пока мы будем объяснять учителям, Мия замёрзнет. Идём сейчас."
bg bg07_zal_tysyachi_svechey_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "Беру фонари! И пирог. На всякий случай."
bg bg07_zal_tysyachi_svechey scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "Я оставлю Лире записку. Чтобы, если что, нас искали в правильном месте."
"Друзья выбегают из зала и мчатся к опушке."
goto m22

scene m21_b
bg bg25_kabinet_rektora
hide all
"📍 Кабинет ректора"
bg bg25_kabinet_rektora_right scroll=0.524 transition=fade transitionMs=650
show orion serious
"Эва влетает в кабинет, едва постучав. Ректор Орион и профессор Лира склонились над картой."
bg bg25_kabinet_rektora_left scroll=0.476 transition=fade transitionMs=650
show eva scared
eva: "Мия пропала в Лунном лесу! Её отправила туда профессор Селена!"
bg bg25_kabinet_rektora_right scroll=0.524 transition=fade transitionMs=650
show orion serious
orion: "Я сам приказал убрать пятую раму из учебников. Дома уже делили между собой наследство Нокса. Я боялся, что они расколют школу."
bg bg25_kabinet_rektora_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "Теперь Мия ищет ответы одна. А могла бы просто спросить вас."
if x_witness + x_watch + x_dust + x_print + x_hunger + x_lake + x_slip + x_leaf + f_note5 >= 2
  set f_pass = 1
  bg bg25_kabinet_rektora_right scroll=0.524 transition=fade transitionMs=650
  show orion neutral
  orion: "Две независимые улики. Берите пропуск. Я займусь поисками Мии."
end
bg bg25_kabinet_rektora_right scroll=0.524 transition=fade transitionMs=650
show orion neutral
orion: "Лира, поднимайте Бора. Все в лес. Немедленно."
bg bg25_kabinet_rektora_right scroll=0.524 transition=fade transitionMs=650
show lira surprised
lira: "А вы — в гостиную, и ни шагу из замка!"
bg bg13_gostinaya_rassveta
hide all
"📍 Гостиная Дома Рассвета"
bg bg13_gostinaya_rassveta_right scroll=0.524 transition=fade transitionMs=650
show avrora sad
"Друзья сидят у окна. Из него видно и лес, и озеро. По лесу мечутся огоньки фонарей учителей."
bg bg13_gostinaya_rassveta scroll=0.5 transition=fade transitionMs=650
show alarih worried
alarih: "Смотри. Озеро."
bg bg13_gostinaya_rassveta_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
"По пустому берегу быстро идёт высокая фигура в мантии с узором затмения. Она останавливается у старой ивы и исчезает под корнями."
bg bg13_gostinaya_rassveta_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "Она знала, что все уйдут в лес. Ей нужно было, чтобы замок опустел."
"Через час учителя приводят Мию — замёрзшую, но целую. Звёздного ключа у неё уже нет."
set f_selena_exposed = 1
goto m23

scene m21_c
bg bg07_zal_tysyachi_svechey_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "Ворон, ты знаешь лес?"
bg bg07_zal_tysyachi_svechey_right scroll=0.524 transition=fade transitionMs=650
show voron smile
voron: "Отец каждое лето таскал меня туда учиться «держать лицо перед опасностью». Знаю каждую корягу."
bg bg07_zal_tysyachi_svechey_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "Ну надо же. Полезный Ворон. Запишу в дневник."
bg bg07_zal_tysyachi_svechey_right scroll=0.524 transition=fade transitionMs=650
show voron neutral
voron: "Записывай быстрее, мы теряем время."
set f_voron_with = 1
goto m22

scene m22
bg bg35_opushka_lesa
hide all
"📍 Опушка Лунного леса, сумерки"
bg bg35_opushka_lesa_left scroll=0.476 transition=fade transitionMs=650
show eva serious
"Деревья с серебристой корой. Тропинка уходит в туман. Где-то ухает сова, и Эва невольно ищет глазами Люмена."
bg bg35_opushka_lesa_right scroll=0.524 transition=fade transitionMs=650
show avrora surprised
avrora: "Мия! Ми-и-я!"
"Лес молчит. Только туман медленно ползёт между стволами."
bg bg36_lunnyy_les
hide all
"📍 Чаща Лунного леса"
"Стволы светятся серебром, в голубом тумане кружат сотни светлячков. Они вдруг выстраиваются в светящуюся тропу и плывут вглубь леса, будто зовут за собой."
bg bg36_lunnyy_les_right scroll=0.524 transition=fade transitionMs=650
show avrora surprised
avrora: "Если это ловушка, то очень красивая."
bg bg36_lunnyy_les scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "Красота не является доказательством безопасности. Светлячки так себя не ведут. Обычно."
bg bg36_lunnyy_les_left scroll=0.476 transition=fade transitionMs=650
show eva scared
eva: "Но Мия могла пойти именно за ними…"
"Эва прикрывает кристалл. Все светлячки разом гаснут. Открывает — и видит на ближайшем стволе царапину, которую сама оставила десять минут назад."
bg bg36_lunnyy_les scroll=0.5 transition=fade transitionMs=650
show alarih neutral
alarih: "Селена отразила твой свет. Мы всё это время ходили за собой."
if x_ribbon == 1 && f_amulet_track == 0
  set x_ribbon = 0
  set x_safe = 1
  "Лента нагревается и разрывает петлю отражений."
end
menu numbered=false title="Как сбить отражение?"
choice "Погасить огонёк и идти на ощупь"
  set seed = seed + 811
  set x_safe = 1
  "Маяк гаснет. Чужие огни складываются в кольцо."
  goto m22_menu
choice "Продолжить светить"
  set seed = seed + 818
  set chance = zn - 0
  if chance < 10
    set chance = 10
  end
  if chance > 90
    set chance = 90
  end
  set seed = (seed * 75 + 74) % 65537
  set roll = 100 - (seed % 100)
  set need = chance
  "🎲 Шанс успеха — {chance} %. Успех при броске от 1 до {chance} включительно."
  if roll <= need
    set x_safe = 1
    "Выпало {roll}. Успех! Эва отличает настоящую тропу."
  else
    "Выпало {roll}. Неудача! Лес замыкается вокруг друзей."
  end
  goto m22_menu
end

scene m22_menu
if (f_iskra == 1) && (f_map == 1)
  menu numbered=false title="Каким путём идти?"
  choice "А) За светлячками"
    set seed = seed + 514
    goto m22_a
  choice "Б) За оленёнком Искрой"
    set seed = seed + 521
    goto m22_b
  choice "В) По карте Полночи"
    set seed = seed + 528
    goto m22_c
  end
elif !(f_iskra == 1) && (f_map == 1)
  menu numbered=false title="Каким путём идти?"
  choice "А) За светлячками"
    set seed = seed + 514
    goto m22_a
  choice "В) По карте Полночи"
    set seed = seed + 528
    goto m22_c
  end
elif (f_iskra == 1) && !(f_map == 1)
  menu numbered=false title="Каким путём идти?"
  choice "А) За светлячками"
    set seed = seed + 514
    goto m22_a
  choice "Б) За оленёнком Искрой"
    set seed = seed + 521
    goto m22_b
  end
else
  menu numbered=false title="Каким путём идти?"
  choice "А) За светлячками"
    set seed = seed + 514
    goto m22_a
  end
end

scene m22_a
if x_safe == 1 -> m22_a_ok
bg bg36_lunnyy_les_left scroll=0.476 transition=fade transitionMs=650
show eva serious
"Друзья идут по светящейся тропе. Светлячки кружат всё быстрее, туман густеет."
set bonus = 0
if f_voron_with == 1
  set bonus = 20
  "🖤 Ворон знает лес: +20 % к шансу."
end
set chance = zn + bonus
if charm == 1
  set chance = chance + 10
  set charm = 0
  "🎀 Оберег мамы помогает: +10 %."
end
if potion_clear == 1
  set chance = chance + 10
  set potion_clear = 0
  "🧪 Зелье ясного взгляда помогает: +10 %."
end
if chance < 10
  set chance = 10
end
if chance > 90
  set chance = 90
end
set need = chance
set seed = (seed * 75 + 74) % 65537
set roll = 100 - (seed % 100)
"🎲 Шанс успеха — {chance} %. Успех при броске от 1 до {chance} включительно."
if roll <= need
  "✨ Выпало {roll} — удача!"
  goto m22_a_ok
end
"✖ Выпало {roll} — неудача."
goto m22_a_fail

scene m22_a_ok
bg bg36_lunnyy_les_left scroll=0.476 transition=fade transitionMs=650
show eva light
eva: "Подождите. Эти светлячки не настоящие. У них нет тепла."
"Эва поднимает ладонь, и её свет вспыхивает ярко и чисто. Фальшивые светлячки гаснут один за другим, как задутые свечи. Остаются только настоящие — немного, но они летят в другую сторону."
bg bg36_lunnyy_les_right scroll=0.524 transition=fade transitionMs=650
show avrora surprised
avrora: "Ты только что погасила чужое заклинание! Как?!"
bg bg36_lunnyy_les_left scroll=0.476 transition=fade transitionMs=650
show eva happy
eva: "Профессор Лира говорила: свет не обманешь. Он чувствует, где ложь."
set k4_ok = 1
goto m22_glade

scene m22_a_fail
bg bg36_lunnyy_les_left scroll=0.476 transition=fade transitionMs=650
show eva sad
"Тропа водит друзей кругами. Через час они снова выходят к тому же поваленному дереву. И ещё раз. И ещё."
bg bg36_lunnyy_les_right scroll=0.524 transition=fade transitionMs=650
show avrora sad
avrora: "Мы здесь уже были. Я помню этот пень. Он похож на профессора Морока."
bg bg36_lunnyy_les scroll=0.5 transition=fade transitionMs=650
show alarih worried
alarih: "Это иллюзия. Нас водят по кругу."
"Только к рассвету туман рассеивается, и друзья находят Мию — замёрзшую, но целую. Кристалл, который она держала, погас и рассыпался в пыль."
set k4_ok = 0
goto m22_glade

scene m22_b
bg bg36_lunnyy_les_right scroll=0.524 transition=fade transitionMs=650
show iskra neutral
"Из тумана бесшумно выходит серебристый оленёнок. Его пятнышки светятся, как маленькие звёзды."
bg bg36_lunnyy_les_left scroll=0.476 transition=fade transitionMs=650
show eva happy
eva: "Искра! Ты меня нашла!"
"Оленёнок тычется носом Эве в ладонь, фыркает на фальшивых светлячков и уверенно сворачивает с их тропы в сторону."
bg bg36_lunnyy_les scroll=0.5 transition=fade transitionMs=650
show alarih smile
alarih: "Животные чувствуют иллюзии лучше нас. Следуем за ней."
set iskra_here = 1
set k4_ok = 1
goto m22_glade

scene m22_c
bg bg36_lunnyy_les scroll=0.5 transition=fade transitionMs=650
show alarih smile
"Аларих разворачивает карту Полночи. Линии на пергаменте вспыхивают и складываются в тропинку, которая ведёт мимо светлячков."
alarih: "Здесь отмечено: «Камень звезды». Поляна у старого дерева. Нам туда."
bg bg36_lunnyy_les_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "Обожаю, когда у нас есть карта. Обычно у нас есть только я и паника."
set k4_ok = 1
goto m22_glade

scene m22_glade
bg bg37_polyana_dereva
hide all
"📍 Поляна со светящимся деревом"
bg bg37_polyana_dereva_right scroll=0.524 transition=fade transitionMs=650
show lili scared
"Посреди поляны стоит огромное дерево. Его листва мягко светится, как тысяча маленьких фонарей. У корней, обхватив колени, сидит девочка с каштановыми косичками."
show lili scared
lili: "Эва?.. Я здесь! Я думала, никто не придёт…"
bg bg37_polyana_dereva_left scroll=0.476 transition=fade transitionMs=650
show eva happy
"Эва бросается к ней и укрывает своим плащом. Аврора суёт Мия в руки кусок пирога."
eva: "Мы тебя нашли. Ты цела? Ничего не болит?"
bg bg37_polyana_dereva_right scroll=0.524 transition=fade transitionMs=650
show lili scared
lili: "Нет. Только замёрзла. Профессор Селена дала мне письмо для мастера Бора… а потом светлячки повели меня не туда. Я шла, шла, а лес всё не кончался."
bg bg37_polyana_dereva scroll=0.5 transition=fade transitionMs=650
show alarih serious
bg bg37_polyana_dereva_right scroll=0.524 transition=fade transitionMs=650
show lili neutral
lili: "Потом ты звала меня из чащи. Твоим голосом, но очень холодно. Велела бросить росток, он якобы всех задерживает."
bg bg37_polyana_dereva_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "И что ты сделала?"
bg bg37_polyana_dereva_right scroll=0.524 transition=fade transitionMs=650
show lili neutral
lili: "Спросила, как его зовут. Ты бы сразу сказала «Господин Лопух». А она замолчала."
bg bg37_polyana_dereva scroll=0.5 transition=fade transitionMs=650
show alarih neutral
alarih: "Можно посмотреть письмо?"
"Мия протягивает конверт. Аларих разворачивает его — внутри чистый лист."
show alarih worried
alarih: "Пусто. Письма не было. Тебя просто отправили в лес."
set x_voice = 1











if k4_ok == 1
  bg bg37_polyana_dereva
  bg bg37_polyana_dereva_right scroll=0.524 transition=fade transitionMs=650
  show lili happy
  "Мия раскрывает ладони. Между пальцами сияет маленький кристалл в форме звезды. К одному лучу прицепился тонкий корешок."


  lili: "Я поливала здесь крохотный корешок всё лето. Сегодня он пробил землю и вытолкнул звезду прямо мне в ладонь."
  bg bg37_polyana_dereva_left scroll=0.476 transition=fade transitionMs=650
  show eva neutral
  eva: "Значит, это он о тебе позаботился."
  if k4 == 0
    set k4 = 1
    set keys = keys + 1
    "⭐ Найден звёздный ключ! Ключей: {keys} из 5."
  end
end
"Друзья выводят Мию из леса и направляются к замку."
if iskra_here == 1
  bg bg37_polyana_dereva_right scroll=0.524 transition=fade transitionMs=650
  show iskra neutral
  "На опушке Искра касается носом ладони Эвы и исчезает между деревьями."
end
bg bg27_bolnichnoe_krylo
hide all
"📍 Больничное крыло, утро"
bg bg27_bolnichnoe_krylo_right scroll=0.524 transition=fade transitionMs=650
show lili happy
"Мия сидит на белой кровати, укутанная в три одеяла, и пьёт горячий шоколад. Рядом на тумбочке — её росток в горшочке, Аврора принесла его из зала."
lili: "Спасибо, что пришли за мной. Никто никогда за мной не приходил. Я ведь тихая, меня обычно не замечают."
bg bg27_bolnichnoe_krylo_left scroll=0.476 transition=fade transitionMs=650
show eva shy
eva: "Я заметила. Ты разговариваешь с ростками. Это сложно не заметить."
goto m22_hosp_menu

scene m22_hosp_menu
menu numbered=false title="Что делать дальше?"
choice "Остаться с Мией и рассказать историю про Уголька"
  set seed = seed + 535
  set dr = dr + 5
  if dr > 100
    set dr = 100
  end
  if dr < 0
    set dr = 0
  end
  "♥ Дружба +5 → {dr}"
  goto m23
choice "Уйти в библиотеку повторять руны"
  set seed = seed + 542
  set zn = zn + 5
  if zn > 100
    set zn = 100
  end
  if zn < 0
    set zn = 0
  end
  "✦ Знания +5 → {zn}"
  goto m23
end

scene m23
bg bg18_klass_artefaktoriki
hide all
"📍 Коридор у класса артефакторики"
bg bg18_klass_artefaktoriki_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
"Эва и Аларих возвращаются с урока. У дверей класса их ждёт профессор Селена. Она улыбается, но улыбка не доходит до глаз."
selena: "Мисс Эва. Мистер Аларих. Зайдите ко мне. Ненадолго."
bg bg26_kabinet_seleny
hide all
"📍 Личный кабинет Селены"
bg bg26_kabinet_seleny_left scroll=0.476 transition=fade transitionMs=650
show eva scared
"Фиолетовые шторы задёрнуты. Свечи горят ровно, не колыхаясь. На стене — символ солнечного затмения. Селена закрывает дверь, и щелчок замка звучит слишком громко."
bg bg26_kabinet_seleny_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
"Селена садится за стол и кладёт ладони в длинных перчатках на столешницу."
selena: "Вы нашли то, что вам не по силам. Дневник основательницы. Я знаю, что он у вас. Отдайте его мне. Я защищу Сердце."
bg bg26_kabinet_seleny_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "От кого? От вас?"
bg bg26_kabinet_seleny_right scroll=0.524 transition=fade transitionMs=650
show selena cold
"На секунду лицо Селены застывает. Потом она тихо смеётся."
selena: "От тех, кто не способен понять цену силы. От детей, которые играют в героев. От стариков, которые сто лет прячут правду за легендами."
bg bg26_kabinet_seleny scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "Дневник не принадлежит вам."
bg bg26_kabinet_seleny_right scroll=0.524 transition=fade transitionMs=650
show selena cold
selena: "Вы смелы для мальчика, который боится собственного отца. Интересно, что скажет член Магического совета, узнав о ночных прогулках сына?"
bg bg26_kabinet_seleny_left scroll=0.476 transition=fade transitionMs=650
show eva light
"Аларих бледнеет и опускает глаза. Эва делает шаг вперёд и встаёт между ним и столом."
eva: "Не смейте ему угрожать."
bg bg26_kabinet_seleny_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
selena: "Я никому не угрожаю, мисс Эва. Я предлагаю выбор."
if f_amulet_track == 1
  if x_ribbon == 1
    set x_ribbon = 0
    "Лента забирает голод браслета. Её звезда гаснет."
  else
    "Браслет выпил часть света Эвы."
    set zn = zn - 5
    if zn > 100
      set zn = 100
    end
    if zn < 0
      set zn = 0
    end
    "Знания -5 → {zn}"
  end
end
show selena neutral
selena: "У меня есть и другое предложение. Твой отклик, моя печать. Мы вдвоём откроем Сердце сегодня, даже если ты не собрала ключи."
bg bg26_kabinet_seleny_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "А что станет с теми, кто не согласится?"
bg bg26_kabinet_seleny_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
selena: "Им больше никогда не придётся бояться за свой дар."
"Селена нажимает на перстень. На стол ложится тень герба с выломанным пятым лучом."
selena: "У нас его выламывают в день совершеннолетия. Чтобы каждый помнил, чего Нокс лишил семью. Мне было шестнадцать. Я неделю прятала руку в карман."
hide all
bg bg77_art
"На семейной печати Селены выломан один луч."
bg bg26_kabinet_seleny
menu numbered=false title="О чём спросить Селену?"
choice "Зачем вам власть над Сердцем?"
  set seed = seed + 811
  set x_motive = 1
  bg bg26_kabinet_seleny_right scroll=0.524 transition=fade transitionMs=650
  show selena neutral
  selena: "Я хочу знать, что утром ни один ребёнок не проснётся без дара."
  goto m23_menu
choice "Кто разрешил вам решать за нас?"
  set seed = seed + 818
  bg bg26_kabinet_seleny_right scroll=0.524 transition=fade transitionMs=650
  show selena neutral
  selena: "Когда-то это было правом моего рода."
  goto m23_menu
end

scene m23_menu
menu numbered=false title="Что ответить Селене?"
choice "А) Отдать дневник"
  set seed = seed + 549
  goto m23_a
choice "Б) Отказаться"
  set seed = seed + 556
  goto m23_b
choice "В) Отдать подделку, которую написал Аларих"
  set seed = seed + 563
  goto m23_c
end

scene m23_a
bg bg26_kabinet_seleny_left scroll=0.476 transition=fade transitionMs=650
show eva sad
eva: "Ладно. Только не трогайте Алариха."
bg bg26_kabinet_seleny_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
"Эва медленно кладёт дневник на стол. Пальцы Селены в перчатках накрывают обложку."
selena: "Мудрое решение. Видите, как просто? Можете идти."
bg bg13_gostinaya_rassveta
hide all
"📍 Гостиная Дома Рассвета"
bg bg13_gostinaya_rassveta scroll=0.5 transition=fade transitionMs=650
show alarih shy
alarih: "Ты отдала его… из-за меня."
bg bg13_gostinaya_rassveta_left scroll=0.476 transition=fade transitionMs=650
show eva sad
eva: "Ты бы сделал то же самое."
bg bg13_gostinaya_rassveta_right scroll=0.524 transition=fade transitionMs=650
show avrora sad
avrora: "А теперь у неё есть всё, что нужно. Отлично. Просто отлично."
set f_diary_selena = 1
goto m24

scene m23_b
bg bg26_kabinet_seleny_left scroll=0.476 transition=fade transitionMs=650
show eva light
eva: "Нет. Дневник останется у нас."
bg bg26_kabinet_seleny_right scroll=0.524 transition=fade transitionMs=650
show selena angry
"Свечи на столе вздрагивают. Селена встаёт. Она выше, чем казалась."
selena: "Жаль. Совет очень внимательно относится к стипендиатам с замечаниями. Подумайте, что будет с вашей мамой, если вас отправят домой."
bg bg26_kabinet_seleny_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "Я подумала. Ответ всё равно «нет»."
bg bg26_kabinet_seleny_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
"Селена открывает дверь. Её лицо снова вежливое и спокойное."
selena: "Ступайте. И передайте мисс Авроре, чтобы не опаздывала на мой урок."
set f_selena_ahead = 1
menu numbered=false title="Как объяснить отказ?"
choice "Посочувствовать её семье"
  set seed = seed + 811
  set dr = dr + 5
  if dr > 100
    set dr = 100
  end
  if dr < 0
    set dr = 0
  end
  "Дружба +5 → {dr}"
  set x_doubt = 1
  bg bg26_kabinet_seleny_left scroll=0.476 transition=fade transitionMs=650
  show eva neutral
  eva: "Я тоже скучаю по маме. Иногда думаю, как она там одна. Вы хотели, чтобы вашей больше не пришлось бояться за свой дар?"
  bg bg26_kabinet_seleny_right scroll=0.524 transition=fade transitionMs=650
  show selena tears
  selena: "Однажды я увидела, как она трижды пыталась зажечь свечу. Я сделала вид, что не заметила. До сих пор стыдно."
  bg bg26_kabinet_seleny_left scroll=0.476 transition=fade transitionMs=650
  show eva sad
  eva: "Вам тоже было страшно. Мне жаль, что тогда вам не с кем было об этом поговорить."
  "Эва придвигает второй стул. Несколько минут они сидят молча."
  bg bg26_kabinet_seleny_right scroll=0.524 transition=fade transitionMs=650
  show selena neutral
  selena: "Она ведь потом принесла вторую свечку. Сказала, что зажжём вместе."
  bg bg26_kabinet_seleny_left scroll=0.476 transition=fade transitionMs=650
  show eva neutral
  eva: "А если попробовать так же и сейчас? Спросить остальных, кто готов помочь."
  "Селена разжимает пальцы. Впервые за весь разговор она не требует дневник."
  goto m24
choice "Прервать разговор"
  set seed = seed + 818
  "Эва закрывает за собой дверь."
  goto m24
end

scene m23_c
bg bg26_kabinet_seleny_left scroll=0.476 transition=fade transitionMs=650
show eva serious
"Эва достаёт из сумки книгу в кожаном переплёте. Руны на её страницах выглядят древними — Аларих переписывал их всю ночь, а Аврора «состарила» страницы над свечой."
eva: "Возьмите. Только пообещайте, что защитите Сердце."
set bonus = 0
if alarich_off == 0
  set bonus = 10
  "♥ Аларих рядом: +10 % к шансу."
end
set chance = zn + bonus
if charm == 1
  set chance = chance + 10
  set charm = 0
  "🎀 Оберег мамы помогает: +10 %."
end
if potion_clear == 1
  set chance = chance + 10
  set potion_clear = 0
  "🧪 Зелье ясного взгляда помогает: +10 %."
end
if chance < 10
  set chance = 10
end
if chance > 90
  set chance = 90
end
set need = chance
set seed = (seed * 75 + 74) % 65537
set roll = 100 - (seed % 100)
"🎲 Шанс успеха — {chance} %. Успех при броске от 1 до {chance} включительно."
if roll <= need
  "✨ Выпало {roll} — удача!"
  goto m23_c_ok
end
"✖ Выпало {roll} — неудача."
goto m23_c_fail

scene m23_c_ok
bg bg26_kabinet_seleny_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
"Селена листает страницы. Её пальцы скользят по рунам, глаза жадно бегут по строчкам."
selena: "Благодарю. Вы поступили правильно, мисс Эва. Я этого не забуду."
bg bg13_gostinaya_rassveta
hide all
"📍 Гостиная Дома Рассвета"
bg bg13_gostinaya_rassveta_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "Она поверила?! Она правда поверила?!"
bg bg13_gostinaya_rassveta scroll=0.5 transition=fade transitionMs=650
show alarih smile
alarih: "В моей подделке путь в подземелье ведёт в бывший винный погреб. Там очень много пыльных бочек."
"Эва вспоминает, как над одной из строк Селена вдруг замерла."
bg bg13_gostinaya_rassveta_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
selena: "«Пусть моя дочь сама решит, кому хранить её свет». Откуда у мальчишки эти слова?"
"Аларих тихо признаётся Эве, что переписал эту строчку с семейного листка. В подделке была ровно одна настоящая фраза."
set f_ink = 1
goto m24

scene m23_c_fail
bg bg26_kabinet_seleny_right scroll=0.524 transition=fade transitionMs=650
show selena angry
"Селена проводит пальцем по руне — и та осыпается чернильной пылью."
selena: "Подделка. Как наивно. Вы правда думали, что меня можно обмануть чернилами и свечкой?"
"Она швыряет книгу на пол. Свечи гаснут разом."
selena: "Вон."
set f_selena_ahead = 1
bg bg26_kabinet_seleny scroll=0.5 transition=fade transitionMs=650
show alarih neutral
alarih: "Она узнала строку Нокса. Видела, как задрожала её рука?"
goto m24

scene m24
bg bg13_gostinaya_rassveta
hide all
"📍 Гостиная Дома Рассвета, вечер"
bg bg13_gostinaya_rassveta_left scroll=0.476 transition=fade transitionMs=650
show eva serious
"На столе разложены карта, записи, найденные звёздные ключи. Уголёк спит прямо на карте, свернувшись клубком. За окном над озером висит огромная полная луна."
eva: "Завтра первое полнолуние весны. Ночь звездопада. Нам нужен план, а не ещё одна догадка."
bg bg13_gostinaya_rassveta scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "Посчитаем, что у нас есть. Ключи… дневник… знание, где вход. И Селена, которая знает почти столько же."
bg bg13_gostinaya_rassveta_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "А ещё у нас есть мы. Это важнее карты."
bg bg13_gostinaya_rassveta scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "Ректор может дать пропуск в подземелье, если поверит нам."
bg bg13_gostinaya_rassveta_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "Или пойдём сами. Как всегда."
bg bg13_gostinaya_rassveta_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "Смелость не должна превращаться в беспечность. Мы уже один раз полезли в Запретную секцию без плана."
"На обороте карты Эва находит запасную дорогу от зеркального зала к выходу."
bg bg13_gostinaya_rassveta_right scroll=0.524 transition=fade transitionMs=650
show avrora neutral
avrora: "Запасной выход! Узкий какой. Придётся идти по одному."
if x_planned == 0
  hide all
  bg escapeMap
  "Красный крест отмечает обрушенный мост. Бирюзовый пунктир уходит вправо и огибает провал. По нему можно добраться до ворот со звездой."
  bg bg13_gostinaya_rassveta
  set x_planned = 1
  menu numbered=false title="Включить запасной путь в план?"
  choice "Отметить обходной путь на карте"
    set seed = seed + 811
    set dr = dr + 5
    if dr > 100
      set dr = 100
    end
    if dr < 0
      set dr = 0
    end
    "Дружба +5 → {dr}"
    set f_route = 1
    goto m24_menu
  choice "Сосредоточиться на главном входе"
    set seed = seed + 818
    "Друзья сворачивают карту."
    goto m24_menu
  end
end
goto m24_menu

scene m24_menu
if (f_amulet_bait == 1)
  menu numbered=false title="Какой план выбрать?"
  choice "А) Рассказать всё ректору"
    if l24a == 1
      "🔒 Этот путь уже пройден — нужно попробовать по-другому."
      goto m24_menu
    end
    set l24a = 1
    set seed = seed + 570
    goto m24_a
  choice "Б) Идти втроём"
    if l24b == 1
      "🔒 Этот путь уже пройден — нужно попробовать по-другому."
      goto m24_menu
    end
    set l24b = 1
    set seed = seed + 577
    goto m24_b
  choice "В) Оставить браслет Селены как приманку"
    if l24c == 1
      "🔒 Этот путь уже пройден — нужно попробовать по-другому."
      goto m24_menu
    end
    set l24c = 1
    set seed = seed + 584
    goto m24_c
  end
else
  menu numbered=false title="Какой план выбрать?"
  choice "А) Рассказать всё ректору"
    if l24a == 1
      "🔒 Этот путь уже пройден — нужно попробовать по-другому."
      goto m24_menu
    end
    set l24a = 1
    set seed = seed + 570
    goto m24_a
  choice "Б) Идти втроём"
    if l24b == 1
      "🔒 Этот путь уже пройден — нужно попробовать по-другому."
      goto m24_menu
    end
    set l24b = 1
    set seed = seed + 577
    goto m24_b
  end
end

scene m24_a
bg bg25_kabinet_rektora
hide all
"📍 Кабинет ректора, ночь"
bg bg25_kabinet_rektora_right scroll=0.524 transition=fade transitionMs=650
show orion serious
"Карта звёзд под потолком вращается быстрее, чем обычно, будто тоже волнуется. Ректор Орион слушает молча, сложив руки."
bg bg25_kabinet_rektora_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "…И поэтому мы думаем, что завтра Селена попробует забрать Сердце себе."
if (zn >= 50 && dr >= 50) || f_morok_trust == 1 || f_pass == 1 -> m24_a_yes
goto m24_a_no

scene m24_a_yes
show morok neutral
"Дверь открывается, и входит профессор Морок. Если у героев есть флаг «Доверие Морока», он встаёт рядом с ними."
morok: "Они говорят правду, архимагистр. Я сам видел, кто крадёт пыль."
show orion neutral
orion: "Значит, время пришло. Сто лет я ждал учеников, которым Сердце откликнется. Возьмите Звёздный пропуск. Мы будем рядом."
"Ректор кладёт на стол серебряную пластинку со звездой."
set f_pass = 1
goto m25

scene m24_a_no
bg bg25_kabinet_rektora_right scroll=0.524 transition=fade transitionMs=650
show orion neutral
orion: "Это очень серьёзные обвинения, дети. Профессор Селена — уважаемый маг. Без доказательств я не могу ничего сделать. Идите спать."
bg bg13_gostinaya_rassveta
hide all
"📍 Гостиная Дома Рассвета"
bg bg13_gostinaya_rassveta_right scroll=0.524 transition=fade transitionMs=650
show avrora sad
avrora: "Ну вот. Значит, всё-таки сами."
goto m25

scene m24_b
if dr >= 40 || (dr >= 35 && x_key == 1) -> m24_b_yes
goto m24_b_no

scene m24_b_yes
show eva sad
eva: "Я не прошу вас идти. Это опасно."
show avrora laugh
avrora: "А мы и не спрашиваем разрешения. Втроём. Как с самого начала."
show alarih smile
alarih: "Я взял словарь рун, бинты и три пирога. Я учёл всё."
set with_friends = 1
if f_voron_ally == 1
  show voron smile
  "В дверь гостиной стучат. На пороге стоит Ворон."
  voron: "Вчетвером. Не спорьте. Полночь своих не бросает. Даже если «свои» из Рассвета."
end
goto m25

scene m24_b_no
show eva sad
"Друзья переглядываются и отводят глаза. После всех ссор они не готовы рисковать."
show alarih shy
alarih: "Прости. Я… не могу."
show eva sad
eva: "Ничего. Я понимаю."
"Ночью Эва одна спускается к озеру."
set with_friends = 0
goto m25

scene m24_c
bg bg41_galereya_osnovateley
hide all
"📍 Галерея основателей, ночь"
bg bg41_galereya_osnovateley_left scroll=0.476 transition=fade transitionMs=650
show eva light
"Эва поднимается в Северную башню. Портреты спят. Она снимает с руки серебряный браслет Селены и вешает его на раму пятого портрета."
eva: "Пусть Селена ищет меня здесь."
if f_letter == 1
  bg bg59_portret_noks
  hide all
  "Портрет уже очищен. Нокс смотрит на браслет и грустно улыбается."
  "Нокс: «Хитро. Мой род всегда попадался на самые простые ловушки.»"
else
  bg bg41_galereya_osnovateley
  hide all
  "Из-под чёрной краски доносится тихий вздох."
  "Голос из-под краски: «Хитро. Мой род всегда попадался на самые простые ловушки.»"
end
if k5 == 0
  set k5 = 1
  set keys = keys + 1
  "⭐ Найден звёздный ключ! Ключей: {keys} из 5."
end
goto m25

scene m25
"🌠 Акт IV «Ночь звездопада»"
"✦ Знания: {zn}   ♥ Дружба: {dr}   ⭐ Ключи: {keys}   ⚠ Замечания: {remarks}"
bg bg38_bereg_ozera
hide all
"📍 Берег озера, ночь"
bg bg38_bereg_ozera_left scroll=0.476 transition=fade transitionMs=650
show eva surprised
"Небо над озером Тихой Луны оживает: одна за другой падают звёзды, оставляя золотые следы. Вода светится в ответ."
bg bg38_bereg_ozera_right scroll=0.524 transition=fade transitionMs=650
show avrora surprised
avrora: "Красиво… Даже страшно, как красиво."
"Под корнями старой ивы чернеет проход."
bg bg42_vhod_v_podzemele
hide all
"📍 Вход в подземелье под озером"
bg bg42_vhod_v_podzemele_left scroll=0.476 transition=fade transitionMs=650
show eva serious
"Винтовая лестница уходит вниз. Стены влажные, факелы загораются сами, когда герои проходят мимо. С каждым шагом снизу всё ярче льётся голубое свечение."
bg bg42_vhod_v_podzemele scroll=0.5 transition=fade transitionMs=650
show alarih worried
alarih: "Мы под озером. Над нами тонны воды. Не думайте об этом. Я вот не думаю. Совсем."
bg bg43_dver_osnovateley
hide all
"📍 Дверь основателей"
"Лестница обрывается у огромной круглой каменной двери. На ней пять звёзд и светящиеся руны. Пятая звезда тусклее остальных."
bg bg43_dver_osnovateley scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "Это не обычный замок. Он проверяет, поняли ли мы то, что искали."
bg bg43_dver_osnovateley_right scroll=0.524 transition=fade transitionMs=650
show avrora angry
avrora: "Прекрасно. Даже дверь решила устроить нам экзамен."
"Руны складываются в слова: «Чем больше отдаёшь — тем больше у тебя остаётся. Назови меня — и войди»."
show avrora surprised
avrora: "Деньги? Нет, деньги заканчиваются. Я проверяла."
if zn >= 50
  "💡 В узоре двери Эва замечает свечу, которая зажигает другую свечу."
end
"Эва закрывает надпись рукой. Пять углублений по краям двери остаются тёплыми. Когда она сжимает кулак, камень холодеет."
if f_bor == 1
  bg bg43_dver_osnovateley_left scroll=0.476 transition=fade transitionMs=650
  show eva neutral
  eva: "Бор зажёг чужой фонарь от своей свечи. Нужно назвать то, чем он поделился."
end
if k4 == 1 && x_trust == 0 && x_checked == 0
  set x_checked = 1
  "Ключ дрожит. Успеет ли Эва удержать его свет?"
  set chance = zn - 0
  if chance < 10
    set chance = 10
  end
  if chance > 90
    set chance = 90
  end
  set seed = (seed * 75 + 74) % 65537
  set roll = 100 - (seed % 100)
  set need = chance
  "🎲 Шанс успеха — {chance} %. Успех при броске от 1 до {chance} включительно."
  if roll <= need
    "Выпало {roll}. Успех! Звезда держит форму."
  else
    set k4 = 0
    set keys = keys - 1
    "Выпало {roll}. Неудача! Кристалл рассыпается в тёплую пыль."
  end
end
goto m25_menu

scene m25_menu
if l25a == 1 || l25c == 1
  "После возвращения на двери осталась одна горящая буква. Эва касается её, и загорается слово «Свет»."
  goto m25_ok
end
menu numbered=false title="Какой ответ дать двери?"
choice "А) Золото"
  if l25a == 1
    "🔒 Этот путь уже пройден — нужно попробовать по-другому."
    goto m25_menu
  end
  set l25a = 1
  set seed = seed + 591
  goto m25_wrong
choice "Б) Свет"
  set seed = seed + 598
  goto m25_ok
choice "В) Тайна"
  if l25c == 1
    "🔒 Этот путь уже пройден — нужно попробовать по-другому."
    goto m25_menu
  end
  set l25c = 1
  set seed = seed + 605
  goto m25_wrong
end

scene m25_ok
bg bg43_dver_osnovateley_left scroll=0.476 transition=fade transitionMs=650
show eva light
"Эва поднимает ладонь с огоньком и подносит его к пятой звезде."
eva: "Свет. Если зажечь от своей свечи чужую, твоя не погаснет. А светлее станет обеим."
"Все пять звёзд вспыхивают. Дверь медленно откатывается в сторону с гулом, от которого дрожит пол."
bg bg43_dver_osnovateley scroll=0.5 transition=fade transitionMs=650
show alarih smile
alarih: "«Чем больше отдаёшь». Конечно. Это же про Сердце. Про кристаллы."
hide all
bg bg84_art
"Эва зажигает соседнюю звезду. Её собственный луч не меркнет."
bg bg43_dver_osnovateley
if with_friends == 1 && dr >= 50
  "Пятая звезда отвечает сразу."
else
  set x_debt = 1
  "Пятая звезда ждёт ответа друзей в зеркальном зале."
end
goto m26

scene m25_wrong
bg bg43_dver_osnovateley_left scroll=0.476 transition=fade transitionMs=650
show eva scared
"Руны гаснут. На секунду становится совсем тихо. Потом из щелей в полу поднимается вода."
bg bg43_dver_osnovateley_right scroll=0.524 transition=fade transitionMs=650
show avrora surprised
avrora: "Эва… Это вода? Это же вода?!"
"Вода поднимается мягко, будто тёплое одеяло. Она не холодная и не мокрая — это иллюзия. Она подхватывает героев и уносит вверх по лестнице."
bg bg38_bereg_ozera
hide all
"📍 Берег озера, ночь"
bg bg38_bereg_ozera_left scroll=0.476 transition=fade transitionMs=650
show eva sad
"Друзья сидят на траве у ивы. Одежда сухая, но сердце колотится."
bg bg38_bereg_ozera_right scroll=0.524 transition=fade transitionMs=650
show avrora angry
avrora: "Мокрые… Ну, не мокрые. Но живые. И злые."
bg bg38_bereg_ozera scroll=0.5 transition=fade transitionMs=650
show alarih worried
alarih: "Дверь нас выгнала. Нужно вернуться и подумать ещё раз. А Селена тем временем…"
"↩ Возврат В4: игра возвращается к моменту М24. Неверный ответ и прошлый план закрыты."
set f_selena_ahead = 1
goto m24

scene m26
bg bg44_zerkalnyy_zal
hide all
"📍 Зеркальный зал"
bg bg44_zerkalnyy_zal_left scroll=0.476 transition=fade transitionMs=650
show eva scared
"За дверью — зал из высоких зеркал в серебряных рамах. Отражения уходят в бесконечность. Но в зеркалах не отражения. В каждом — чей-то страх."
"В зеркале перед Эвой — она сама, одна, на пороге родного дома. В руках письмо: «Стипендия отозвана». Мама отворачивается."
show eva sad
eva: "Нет… Это неправда. Мама так никогда не сделает."
bg bg44_zerkalnyy_zal_right scroll=0.524 transition=fade transitionMs=650
show avrora sad
"Перед Авророй — класс, полный смеющихся учеников. Все показывают на неё пальцами."
avrora: "А я вижу, как все смеются, что я глупая. За шутками никто не замечает, как плохо я знаю теорию. Я ведь правда её не понимаю…"
bg bg44_zerkalnyy_zal scroll=0.5 transition=fade transitionMs=650
show alarih worried
"Перед Аларихом — высокий строгий мужчина в мантии Магического совета. Он просто молчит и смотрит."
alarih: "Отец. Он молчит. Это хуже, чем если бы кричал."
bg bg44_zerkalnyy_zal_left scroll=0.476 transition=fade transitionMs=650
show eva scared
"Зеркала тянутся к ним, шепчут, становятся ближе. Пол под ногами исчезает, превращаясь в тёмный провал."
show eva serious
eva: "Тогда хотя бы здесь не будем притворяться."
"В первом зеркале Эве вручают кубок. Весь зал аплодирует, а в первом ряду два пустых кресла. Во втором Аврора держит на плечах падающую башню. Все проходят мимо."
"В третьем Аларих заканчивает безупречный доклад. Внизу страницы мелким почерком выведено «Сегодня опять не с кем поужинать»."
if f_truth == 1
  bg bg44_zerkalnyy_zal_right scroll=0.524 transition=fade transitionMs=650
  show avrora neutral
  avrora: "Помнишь ту лестницу? Если хочешь, посидим и здесь. Сколько надо."
end
hide all
bg bg79_art
"Эва прижимает ладонь к зеркалу. В отражении за её спиной пустые кресла."
bg bg44_zerkalnyy_zal
if f_truth == 1 || x_debt == 1
  "Эва зовёт друзей по именам. Ладони встречаются по обе стороны стекла."
  set with_friends = 1
end
goto m26_menu

scene m26_menu
if (with_friends == 1)
  menu numbered=false title="Как пройти зал?"
  choice "А) Взяться за руки и сказать страхи вслух"
    set seed = seed + 612
    goto m26_a
  choice "Б) Идти вперёд, не глядя в зеркала"
    set seed = seed + 619
    goto m26_b
  choice "В) Разбить зеркала светом"
    set seed = seed + 626
    goto m26_c
  end
else
  menu numbered=false title="Как пройти зал?"
  choice "Б) Идти вперёд, не глядя в зеркала"
    set seed = seed + 619
    goto m26_b
  choice "В) Разбить зеркала светом"
    set seed = seed + 626
    goto m26_c
  end
end

scene m26_a
bg bg44_zerkalnyy_zal_left scroll=0.476 transition=fade transitionMs=650
show eva light
"Эва протягивает руки. Аврора хватает её ладонь, Аларих — другую."
set chance = dr
if x_voice == 1
  set chance = chance + 10
  "Мия научила отличать настоящий голос от подделки. Шанс +10 %."
end
if f_truth == 1
  set chance = chance + 10
  "После разговора в гостиной легче назвать свой страх. Шанс повышается на 10 п. п."
end
if charm == 1
  set chance = chance + 10
  set charm = 0
  "🎀 Оберег мамы помогает: +10 %."
end
if potion_clear == 1
  set chance = chance + 10
  set potion_clear = 0
  "🧪 Зелье ясного взгляда помогает: +10 %."
end
if chance < 10
  set chance = 10
end
if chance > 90
  set chance = 90
end
set need = chance
set seed = (seed * 75 + 74) % 65537
set roll = 100 - (seed % 100)
"🎲 Шанс успеха — {chance} %. Успех при броске от 1 до {chance} включительно."
if roll <= need
  "✨ Выпало {roll} — удача!"
  goto m26_a_ok
end
"✖ Выпало {roll} — неудача."
goto m26_a_fail

scene m26_a_ok
bg bg44_zerkalnyy_zal_left scroll=0.476 transition=fade transitionMs=650
show eva shy
eva: "Я боюсь, что я здесь только из-за удачи. Что я не заслужила."
bg bg44_zerkalnyy_zal_right scroll=0.524 transition=fade transitionMs=650
show avrora sad
avrora: "Я боюсь, что я глупая."
bg bg44_zerkalnyy_zal scroll=0.5 transition=fade transitionMs=650
show alarih shy
alarih: "Я боюсь, что никогда не буду достаточно хорош для отца."
bg friends
hide all
"Как только звучат последние слова, зеркала одно за другим светлеют. Страшные картины тают. Под ногами из света вырастает сияющий мост."
bg bg44_zerkalnyy_zal
bg bg44_zerkalnyy_zal_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "Знаешь… с вами не страшно быть глупой."
bg bg44_zerkalnyy_zal scroll=0.5 transition=fade transitionMs=650
show alarih smile
alarih: "Ты не глупая. Ты просто думаешь руками. А я — головой. Вместе получается целый человек."
bg bg44_zerkalnyy_zal_left scroll=0.476 transition=fade transitionMs=650
show eva happy
eva: "А я думаю сердцем. Значит, нас как раз трое."
set dr = dr + 10
if dr > 100
  set dr = 100
end
if dr < 0
  set dr = 0
end
"♥ Дружба +10 → {dr}"
set f_talk = 1
bg bg44_zerkalnyy_zal_right scroll=0.524 transition=fade transitionMs=650
show avrora neutral
avrora: "Аларих хочет, чтобы его хоть раз позвали, даже если нечего решать."
bg bg44_zerkalnyy_zal scroll=0.5 transition=fade transitionMs=650
show alarih neutral
alarih: "А ты хочешь, чтобы тебя услышали и без шуток. Эва, мы останемся, даже если ты не спасёшь школу."
goto m27

scene m26_a_fail
bg bg44_zerkalnyy_zal_left scroll=0.476 transition=fade transitionMs=650
show eva sad
"Слова застревают в горле. Аврора отворачивается, Аларих отпускает руку. Мост не появляется."
"Друзья долго идут вдоль провала по узкому карнизу, не глядя друг на друга."
if f_route == 1
  "На камне видна знакомая отметка обходного пути. Друзья находят друг друга у выхода."
else
  set with_friends = 0
  "В тумане отстаёт один из друзей."
end
goto m27

scene m26_b
bg bg44_zerkalnyy_zal_left scroll=0.476 transition=fade transitionMs=650
show eva serious
"Эва опускает глаза и идёт, глядя только под ноги. Зеркала шепчут вслед её имя."
if dr < 50 && f_route == 0
  "Аврора останавливается у своего зеркала и не может отвести глаз. Ей ничего не грозит — когда чары спадут, она выйдет на берег. Но дальше Эва идёт без неё."
  bg bg44_zerkalnyy_zal_right scroll=0.524 transition=fade transitionMs=650
  show avrora sad
  avrora: "(издалека) Иди! Я догоню! Обязательно догоню!"
  set with_friends = 0
end
if dr < 50 && f_route == 1
  "По разметке на карте Аврора обходит ловушку и догоняет друзей."
end
goto m27

scene m26_c
bg bg44_zerkalnyy_zal_left scroll=0.476 transition=fade transitionMs=650
show eva light
"Эва вскидывает руки. Вспышка — и зеркала лопаются одно за другим, разлетаясь звенящим дождём осколков."
set chance = zn
if f_thread == 1
  set chance = chance + 10
  "Эва узнаёт нить чар, которую сняла с Искры. Шанс повышается на 10 п. п."
end
if charm == 1
  set chance = chance + 10
  set charm = 0
  "🎀 Оберег мамы помогает: +10 %."
end
if potion_clear == 1
  set chance = chance + 10
  set potion_clear = 0
  "🧪 Зелье ясного взгляда помогает: +10 %."
end
if chance < 10
  set chance = 10
end
if chance > 90
  set chance = 90
end
set need = chance
set seed = (seed * 75 + 74) % 65537
set roll = 100 - (seed % 100)
"🎲 Шанс успеха — {chance} %. Успех при броске от 1 до {chance} включительно."
if roll <= need
  "✨ Выпало {roll} — удача!"
  goto m26_c_ok
end
"✖ Выпало {roll} — неудача."
goto m26_c_fail

scene m26_c_ok
"Проход открыт. Осколки тают в воздухе, не долетая до пола. Но грохот прокатывается по всему подземелью эхом."
bg bg44_zerkalnyy_zal scroll=0.5 transition=fade transitionMs=650
show alarih worried
alarih: "Если Селена здесь, теперь она точно знает, что мы пришли."
set f_selena_ahead = 1
goto m27

scene m26_c_fail
bg bg44_zerkalnyy_zal_left scroll=0.476 transition=fade transitionMs=650
show eva sad
"Свет рассыпается искрами, трещины на зеркалах тут же затягиваются. Остаётся только идти вперёд, не глядя в зеркала."
goto m26_b

scene m27
bg bg45_zal_sozvezdiy
hide all
"📍 Тёмный зал созвездий"
bg bg45_zal_sozvezdiy_left scroll=0.476 transition=fade transitionMs=650
show eva surprised
"Темнота такая густая, что огонёк Эвы освещает только её ладонь. На сводчатом потолке едва видны нарисованные созвездия. Три из них тускло мерцают: Сова, Корона и Дракон."
bg bg45_zal_sozvezdiy_right scroll=0.524 transition=fade transitionMs=650
show lumen neutral
"Из темноты бесшумно вылетает Люмен и садится Эве на плечо."
bg bg45_zal_sozvezdiy_left scroll=0.476 transition=fade transitionMs=650
show eva happy
eva: "Люмен! Ты здесь…"
bg bg45_zal_sozvezdiy_right scroll=0.524 transition=fade transitionMs=650
show lumen neutral
lumen: "Звёзды не указывают путь тем, кто смотрит только вверх. Смотри внутрь."
bg bg45_zal_sozvezdiy scroll=0.5 transition=fade transitionMs=650
show alarih serious
alarih: "Сова связана с хранителями знаний. И с Домом Рассвета."
bg bg45_zal_sozvezdiy_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "А Корона выглядит внушительно! Короны всегда главные."
bg bg45_zal_sozvezdiy scroll=0.5 transition=fade transitionMs=650
show alarih neutral
alarih: "Дракон — символ силы. Тоже вариант."
bg bg45_zal_sozvezdiy_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "Внушительно — не значит верно."
goto m27_menu

scene m27_menu
if k2 == 1 || (x_echo == 1 && dr >= 60)
  menu numbered=false title="Кому доверить Сердце?"
  choice "Сове — хранителю"
    set seed = seed + 811
    goto m27_a
  choice "Короне — правителю"
    set seed = seed + 818
    goto m27_b
  choice "Дракону — сильнейшему"
    set seed = seed + 825
    goto m27_c
  choice "Зажечь пустое место"
    goto m27_right
  end
else
  menu numbered=false title="Кому доверить Сердце?"
  choice "Сове — хранителю"
    set seed = seed + 811
    goto m27_a
  choice "Короне — правителю"
    set seed = seed + 818
    goto m27_b
  choice "Дракону — сильнейшему"
    set seed = seed + 825
    goto m27_c
  end
end

scene m27_a
hide all
bg bg82_art
"Сова охраняет проход, но ей нельзя поручить чужой выбор."
bg bg45_zal_sozvezdiy
set f_selena_ahead = 1
"В темноте приходится идти на ощупь. Селена уже у Сердца."
goto m28

scene m27_right
hide all
bg bg81_art
"Между тремя фигурами есть место, где никто ещё не успел поставить свой герб."
bg bg45_zal_sozvezdiy
set x_empty = 1
bg bg45_zal_sozvezdiy_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "Пусть оно останется свободным. Тогда здесь хватит места каждому."
"По полу бежит золотая дорожка."
goto m28

scene m27_b
hide all
bg bg82_art
"Корона требует подчинения. Звезда гаснет."
bg bg45_zal_sozvezdiy
set f_selena_ahead = 1
"В темноте приходится идти на ощупь. Селена уже у Сердца."
goto m28

scene m27_c
hide all
bg bg82_art
"Дракон силён, но одного его огня мало."
bg bg45_zal_sozvezdiy
set f_selena_ahead = 1
"В темноте приходится идти на ощупь. Селена уже у Сердца."
goto m28

scene m28
bg bg46_zal_serdtsa_tusklyy
hide all
"📍 Зал Звёздного сердца"
bg bg46_zal_serdtsa_tusklyy_left scroll=0.476 transition=fade transitionMs=650
show eva surprised
"Огромная пещера под озером. По стенам стекают струйки воды и светятся голубым. В центре над каменным постаментом парит звезда-кристалл величиной с дом. Её свет тусклый и прерывистый, как дыхание больного."
"Кристаллы друзей начинают мигать в одном ритме со звездой."
bg bg46_zal_serdtsa_tusklyy scroll=0.5 transition=fade transitionMs=650
show alarih worried
alarih: "Сердце… Оно настоящее."
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
"У постамента стоит Селена. В её руках — мешочек со звёздной пылью, на полу вокруг — круг из рун затмения."
show selena cold
selena: "Вы опоздали. Академия слишком долго прятала правду за легендами."
bg bg46_zal_serdtsa_tusklyy_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "Вы хотите спасти Сердце или владеть им?"
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show selena angry
selena: "Разве есть разница, если результат один? Сердце должно принадлежать роду, который его нашёл. Моему роду."
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show lumen glow
lumen: "Есть разница. Свет, удерживаемый силой, перестаёт быть светом."
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show selena cold
selena: "Сова. Конечно. Сто лет сторожишь камень и всё ещё веришь в сказки."
set ritual = 0
if keys < 3 || f_selena_ahead == 1 || f_diary_selena == 1
  set ritual = 1
  "⚠ Селена уже начала ритуал: руны затмения горят фиолетовым (−10 % к дуэли)."
end
show selena neutral
selena: "Моя мать каждое утро зажигала спичку. Могла бы пальцами, но боялась однажды попробовать и не суметь. Я хочу, чтобы у каждого завтра было столько же света, сколько сегодня."
bg bg46_zal_serdtsa_tusklyy_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "А если я хочу отдать часть своего?"
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
selena: "Тогда мне придётся тебе помешать."
if f_ink == 1
  selena: "И всё-таки… почему он написал, что решать должна дочь?"
end
if f_ink == 1 || x_doubt == 1
  menu numbered=false title="Селена медлит. Что делать?"
  choice "Поговорить о выборе её матери"
    set seed = seed + 811
    goto m28_peace
  choice "Остаться при прежнем плане"
    set seed = seed + 818
    goto m28_menu
  end
end
goto m28_menu

scene m28_menu
if (f_letter == 1) && (f_lumen == 1 || f_pass == 1)
  menu numbered=false title="Как остановить Селену?"
  choice "А) Дуэль света"
    set seed = seed + 654
    goto m28_a
  choice "Б) Отдать Селене письмо Нокса"
    set seed = seed + 661
    goto m28_b
  choice "В) Позвать на помощь через Люмена"
    set seed = seed + 668
    goto m28_c
  end
elif !(f_letter == 1) && (f_lumen == 1 || f_pass == 1)
  menu numbered=false title="Как остановить Селену?"
  choice "А) Дуэль света"
    set seed = seed + 654
    goto m28_a
  choice "В) Позвать на помощь через Люмена"
    set seed = seed + 668
    goto m28_c
  end
elif (f_letter == 1) && !(f_lumen == 1 || f_pass == 1)
  menu numbered=false title="Как остановить Селену?"
  choice "А) Дуэль света"
    set seed = seed + 654
    goto m28_a
  choice "Б) Отдать Селене письмо Нокса"
    set seed = seed + 661
    goto m28_b
  end
else
  menu numbered=false title="Как остановить Селену?"
  choice "А) Дуэль света"
    set seed = seed + 654
    goto m28_a
  end
end

scene m28_a
bg bg46_zal_serdtsa_tusklyy_left scroll=0.476 transition=fade transitionMs=650
show eva light
"Селена взмахивает рукой. Из рун затмения поднимается фиолетовая тьма. Эва выходит вперёд и раскрывает ладони — золотой свет встречает тьму на середине зала."
"Пещера дрожит, с потолка сыплются камешки."
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show avrora angry
avrora: "Эва, держись!"
"Каждый раз, когда Эва вздрагивает, тень на полу становится длиннее."
if with_friends == 1
  avrora: "Мне ужасно страшно. Давай бояться по очереди? Я первая."
  bg bg46_zal_serdtsa_tusklyy scroll=0.5 transition=fade transitionMs=650
  show alarih neutral
  alarih: "Я засеку время."
  "Эва фыркает. У ног Селены сразу становится светлее."
end
set bonus = potion_star * 10 - ritual * 10
if dr >= 60
  set bonus = bonus + 10
  "Аврора поднимает огонь. Аларих замыкает рунный круг. Дружба даёт +10 %."
else
  set x_lost = 1
  "Тень касается кристалла Авроры, и на миг он исчезает."
end
"⚔ Бонусы к дуэли: зелье Морока и дружба от 60 — по +10 %, начатый ритуал — −10 %."
set chance = zn + bonus
if charm == 1
  set chance = chance + 10
  set charm = 0
  "🎀 Оберег мамы помогает: +10 %."
end
if potion_clear == 1
  set chance = chance + 10
  set potion_clear = 0
  "🧪 Зелье ясного взгляда помогает: +10 %."
end
if chance < 10
  set chance = 10
end
if chance > 90
  set chance = 90
end
set need = chance
set seed = (seed * 75 + 74) % 65537
set roll = 100 - (seed % 100)
"🎲 Шанс успеха — {chance} %. Успех при броске от 1 до {chance} включительно."
if roll <= need
  "✨ Выпало {roll} — удача!"
  goto m28_win
end
"✖ Выпало {roll} — неудача."
goto m28_lose

scene m28_win
bg bg46_zal_serdtsa_tusklyy_left scroll=0.476 transition=fade transitionMs=650
show eva light
"Аврора встаёт рядом и вплетает в свет Эвы свой огонь. Аларих поднимает щит из рун. Три силы сливаются в одну."
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show selena angry
"Свет сплетается в сияющую сеть и мягко опутывает Селену. Тьма рассеивается. Селена опускается на колени."
selena: "Дети… Меня победили дети."
bg bg46_zal_serdtsa_tusklyy_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "Не дети. Друзья."
goto m29

scene m28_lose
bg bg46_zal_serdtsa_tusklyy_left scroll=0.476 transition=fade transitionMs=650
show eva scared
"Тьма Селены отбрасывает Эву к стене. Огонёк на ладони гаснет."
"Селена поворачивается к Сердцу и касается его обеими руками."
goto k5

scene m28_b
bg bg46_zal_serdtsa_tusklyy_left scroll=0.476 transition=fade transitionMs=650
show eva serious
"Эва достаёт из-за пазухи свёрнутый пергамент."
eva: "Профессор, это вам. От Нокса. Он не был изгнан. Он ушёл сам — потому что хотел, чтобы здесь учились только знатные. А потом жалел об этом всю жизнь."
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show selena angry
selena: "Ложь. Мне с детства рассказывали, как нас обокрали."
bg bg46_zal_serdtsa_tusklyy_left scroll=0.476 transition=fade transitionMs=650
show eva light
eva: "Тогда прочитайте сами."
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show selena tears
"Селена разворачивает письмо. Её руки дрожат. Губы беззвучно шевелятся."
selena: "«…Тем, кто придёт после меня. Я хотел, чтобы свет принадлежал немногим. Я ошибся. Не повторяйте моей ошибки…»"
selena: "Всю жизнь мне говорили, что нас обокрали… А он просил нас не повторять его ошибку."
"Мешочек с пылью падает на камень. Руны затмения гаснут одна за другой."
set letter_given = 1
hide all
bg bg83_art
"«Пятый ключ — не моя кровь. Это ваша воля не повторять меня»."
bg bg46_zal_serdtsa_tusklyy
if zn >= 60 || x_nox == 1
  set x_peace = 1
  bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
  show selena neutral
  selena: "Я отказываюсь от прав на Сердце."
else
  "Селена отступает, но ещё не готова отказаться от притязаний рода."
end
goto m29

scene m28_c
bg bg46_zal_serdtsa_tusklyy_left scroll=0.476 transition=fade transitionMs=650
show eva serious
"Эва поднимает глаза к сове."
eva: "Люмен, позови их. Пожалуйста."
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show lumen glow
"Люмен взмывает к своду и вспыхивает так ярко, что свет пробивается сквозь воду озера. Над замком загорается вторая луна."
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show orion serious
"Через мгновение по лестнице сбегают ректор Орион и профессор Морок."
orion: "Селена. Положите пыль. Это приказ."
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show morok strict
morok: "Как я и говорил, ваши методы преподавания всегда были слишком громкими."
"Селена пытается поднять руку, но Морок одним движением гасит её руны."
set teachers_here = 1
goto m29

scene m29
bg bg46_zal_serdtsa_tusklyy
hide all
"📍 Зал Звёздного сердца"
bg bg46_zal_serdtsa_tusklyy_left scroll=0.476 transition=fade transitionMs=650
show eva surprised
"В зале становится тихо. Сердце едва мерцает — ещё немного, и погаснет совсем. Кристаллы Эвы, Авроры и Алариха бьются в одном ритме с ним."
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show lumen glow
"Люмен опускается на постамент. Его перья светятся так же, как звезда."
lumen: "Теперь ты готова узнать правду, Эва. Я — страж Сердца. А кристаллы учеников — его осколки. У каждого из вас — частица этой звезды."
bg bg46_zal_serdtsa_tusklyy_left scroll=0.476 transition=fade transitionMs=650
show eva surprised
eva: "Частица… Сердца?"
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show lumen glow
lumen: "Каждая выученная тема, каждый добрый поступок — капля его света. Сто лет ученики приносили сюда свет, сами того не зная. Но в этот раз света не хватило."
bg bg46_zal_serdtsa_tusklyy_left scroll=0.476 transition=fade transitionMs=650
show eva serious
eva: "Значит, академия живёт тем, как мы учимся… и как поступаем друг с другом."
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show lumen glow
lumen: "Да. Сердце нельзя зажечь силой одного мага. Только светом, которым делятся."
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "Я всегда знала, что дружба полезнее контрольной."
bg bg46_zal_serdtsa_tusklyy scroll=0.5 transition=fade transitionMs=650
show alarih smile
alarih: "Не вполне научно. Но верно."
"В глубине камня Эва видит себя за кухонным столом. Мама держит крышку шкатулки. На этот раз видно, как долго она не решается её открыть."
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show lumen neutral
lumen: "Кристалл помнит каждую минуту, когда ты могла поступить иначе. Вот что вы принесли сюда."
if x_lost == 1 || with_friends == 0
  if potion_star == 1
    set potion_star = 0
    set with_friends = 1
    "Из колбы Морока вырывается последний огонёк. Он удерживает связь с другом до конца ритуала."
  else
    set with_friends = 0
    "Три огня не могут соединиться."
  end
end
if x_mother == 1
  "Теперь Эва понимает, зачем бабушка берегла ленту. Хранители обсерватории передавали её тому, кто услышит зов."
end
goto m29_menu

scene m29_menu
if with_friends == 1 && dr >= 60 && teachers_here == 1
  if x_five == 1 || x_point == 1 || x_empty == 1
    menu numbered=false title="Как зажечь Сердце?"
    choice "Отдать свой кристалл одной"
      set seed = seed + 811
      goto m29_a
    choice "Соединить три кристалла"
      set seed = seed + 818
      goto m29_b
    choice "Доверить ритуал учителям"
      set seed = seed + 825
      goto m29_c
    choice "Показать Сердцу память пяти звёзд"
      set seed = seed + 832
      set x_memory = 1
      goto m29_b
    end
  else
    menu numbered=false title="Как зажечь Сердце?"
    choice "Отдать свой кристалл одной"
      set seed = seed + 811
      goto m29_a
    choice "Соединить три кристалла"
      set seed = seed + 818
      goto m29_b
    choice "Доверить ритуал учителям"
      set seed = seed + 825
      goto m29_c
    end
  end
end
if with_friends == 1 && dr >= 60 && teachers_here == 0
  if x_five == 1 || x_point == 1 || x_empty == 1
    menu numbered=false title="Как зажечь Сердце?"
    choice "Отдать свой кристалл одной"
      set seed = seed + 811
      goto m29_a
    choice "Соединить три кристалла"
      set seed = seed + 818
      goto m29_b
    choice "Показать Сердцу память пяти звёзд"
      set seed = seed + 825
      set x_memory = 1
      goto m29_b
    end
  else
    menu numbered=false title="Как зажечь Сердце?"
    choice "Отдать свой кристалл одной"
      set seed = seed + 811
      goto m29_a
    choice "Соединить три кристалла"
      set seed = seed + 818
      goto m29_b
    end
  end
end
if (with_friends == 0 || dr < 60) && teachers_here == 1
  menu numbered=false title="Как зажечь Сердце?"
  choice "Отдать свой кристалл одной"
    set seed = seed + 811
    goto m29_a
  choice "Доверить ритуал учителям"
    set seed = seed + 818
    goto m29_c
  end
end
if (with_friends == 0 || dr < 60) && teachers_here == 0
  menu numbered=false title="Как зажечь Сердце?"
  choice "Отдать свой кристалл одной"
    set seed = seed + 811
    goto m29_a
  end
end

scene m29_a
bg bg46_zal_serdtsa_tusklyy_left scroll=0.476 transition=fade transitionMs=650
show eva sad
eva: "Это моя история. Я начала её одна — одна и закончу."
"Эва подносит свой кристалл к Сердцу. Свет её кристалла уходит в звезду. Звезда разгорается, а кристалл Эвы становится прозрачным, как лёд."
if teachers_here == 1 -> k3
goto k4

scene m29_b
bg bg46_zal_serdtsa_tusklyy_left scroll=0.476 transition=fade transitionMs=650
show eva shy
eva: "Вместе?"
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "А как же иначе!"
bg bg46_zal_serdtsa_tusklyy scroll=0.5 transition=fade transitionMs=650
show alarih smile
alarih: "С самого корабля."
"В огне Авроры мелькает лестница, в синем свете Алариха разворачивается семейная страница."
if f_talk == 1
  bg bg46_zal_serdtsa_tusklyy_left scroll=0.476 transition=fade transitionMs=650
  show eva neutral
  eva: "Можно, я положу руку последней?"
  "Друзья кивают. Эва ждёт, пока оба сами протянут ей ладони. Между пальцами проступает пятая звезда."
end
bg friends
hide all
"Аврора и Аларих берут Эву за руки. Золотая нить соединяет их ладони."
bg bg86_art
"Три ладони тянутся к звезде. Кристаллы вспыхивают одновременно — золотым, огненным и рунно-голубым. Свет сплетается в один луч и уходит в Сердце."
if x_memory == 1
  "В кристаллах оживают воспоминания. Вот каюта «Альбатроса», три чашки на столе и Уголёк, уснувший в одной из них. Тогда они ещё не знали, что окажутся здесь вместе."
end
if x_peace == 1 && zn >= 70 && dr >= 70 && (x_glory == 0 || dr >= 75) && (x_nox == 1 || f_letter == 1 || x_legend == 1 || x_refusal == 1)
  menu numbered=false title="На чьё имя записать обещание?"
  choice "Оставить место для каждого"
    set seed = seed + 811
    goto k1
  choice "Подписать втроём"
    set seed = seed + 818
    goto k2
  end
end
goto k2

scene m29_c
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show orion neutral
orion: "Отойдите, дети. Вы сделали больше, чем должны были."
bg bg46_zal_serdtsa_tusklyy_left scroll=0.476 transition=fade transitionMs=650
show eva sad
"Ректор и Морок встают у Сердца. Детей мягко отводят к стене. Эва смотрит, как взрослые делают то, что, может быть, могла сделать она."
goto k3

scene k1
bg bg47_zal_zvezdnogo_serdtsa
hide all
"📍 Зал Звёздного сердца"
bg bg47_zal_zvezdnogo_serdtsa_right scroll=0.524 transition=fade transitionMs=650
show selena tears
"Селена вытирает слёзы и подходит к Сердцу. Четыре ладони — Эвы, Авроры, Алариха и Селены — ложатся на звезду."
selena: "Мой предок хотел, чтобы свет принадлежал немногим. Пусть его потомок исправит это."
bg bg47_zal_zvezdnogo_serdtsa_left scroll=0.476 transition=fade transitionMs=650
show eva happy
"Звезда вспыхивает так ярко, что свет пробивается сквозь толщу озера. Над водой рассыпается звездопад."
bg bg47_zal_zvezdnogo_serdtsa_right scroll=0.524 transition=fade transitionMs=650
show lumen glow
lumen: "Сто лет я ждал, когда свет разделят, а не отнимут."
hide all
bg bg85_art
"Пять лучей сходятся. Силуэт Нокса рассыпается звёздами."
bg bg47_zal_zvezdnogo_serdtsa
bg bg49_prazdnichnyy_pir
hide all
"📍 Зал Тысячи свечей, праздничный пир"
"Через неделю в зале пир. На стене галереи с портрета Нокса снята краска, и его имя возвращено в хроники."
bg bg49_prazdnichnyy_pir_right scroll=0.524 transition=fade transitionMs=650
show orion neutral
orion: "С этого года Академия будет принимать каждого, в ком есть свет. Стипендий станет вдвое больше."
orion: "А Эву, Аврору и Алариха я называю Хранителями Сердца."
bg bg49_prazdnichnyy_pir_right scroll=0.524 transition=fade transitionMs=650
show voron smile
"Зал взрывается аплодисментами. Ворон хлопает громче всех и садится за стол Рассвета."
bg bg49_prazdnichnyy_pir_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "Хранители! Звучит как название группы!"
bg bg49_prazdnichnyy_pir scroll=0.5 transition=fade transitionMs=650
show alarih smile
alarih: "Я напишу отцу. Кажется, впервые мне не страшно."
bg bg49_prazdnichnyy_pir_left scroll=0.476 transition=fade transitionMs=650
show eva happy
eva: "Мам, ты не поверишь…"
"В зале снимают таблицу личного первенства. На её обороте Селена расписывается в отказе от семейных прав и кладёт рядом перстень."
"Пять звёзд на раме складываются в знакомый профиль и рассыпаются по потолку."
eva: "А я всё думала, что мы освободим привидение."
bg bg49_prazdnichnyy_pir_right scroll=0.524 transition=fade transitionMs=650
show lumen neutral
lumen: "Обещание. Теперь его придётся выполнять."
goto the_end

scene k2
bg bg47_zal_zvezdnogo_serdtsa
hide all
"📍 Зал Звёздного сердца"
bg bg47_zal_zvezdnogo_serdtsa_left scroll=0.476 transition=fade transitionMs=650
show eva happy
"Три кристалла вспыхивают одновременно, и Сердце загорается ровным золотым светом."
bg bg47_zal_zvezdnogo_serdtsa_right scroll=0.524 transition=fade transitionMs=650
show selena cold
"Селену уводят преподаватели. До решения совета Селена остаётся под их надзором."
hide all
bg bg86_art
"Три света сплетаются. Пятый луч едва заметен."
bg bg47_zal_zvezdnogo_serdtsa
bg bg49_prazdnichnyy_pir
hide all
"📍 Праздничный пир"
bg bg49_prazdnichnyy_pir_right scroll=0.524 transition=fade transitionMs=650
show orion neutral
"Дом Рассвета получает кубок академии. Ректор лично благодарит троих друзей."
bg bg49_prazdnichnyy_pir_left scroll=0.476 transition=fade transitionMs=650
show eva shy
eva: "Знаешь, Аврора… Я больше не боюсь просить о помощи."
bg bg49_prazdnichnyy_pir_right scroll=0.524 transition=fade transitionMs=650
show avrora laugh
avrora: "Ещё бы. Ты же просила у лучших!"
"Когда гасят свечи, Эва видит над столом четыре яркие звезды и одну тусклую. Аврора пододвигает ей стул."
avrora: "До следующего семестра подождёт?"
bg bg49_prazdnichnyy_pir_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "До завтрака точно."
bg bg49_prazdnichnyy_pir_right scroll=0.524 transition=fade transitionMs=650
show lumen neutral
lumen: "Зажечь свет — только начало. Теперь учитесь его беречь."
goto the_end

scene k3
bg bg47_zal_zvezdnogo_serdtsa
hide all
"📍 Зал Звёздного сердца"
bg bg47_zal_zvezdnogo_serdtsa_right scroll=0.524 transition=fade transitionMs=650
show orion serious
"Ректор и Морок вливают свой свет в Сердце. Звезда загорается. Детей отводят наверх."
"Когда учителя оборачиваются, Селены уже нет — только фиолетовый дым тает у стены."
bg bg14_spalnya_devochek
hide all
"📍 Спальня девочек, утро"
bg bg14_spalnya_devochek_right scroll=0.524 transition=fade transitionMs=650
show avrora angry
avrora: "Нам объявили, что ночью «был красивый звездопад». И всё."
bg bg14_spalnya_devochek_right scroll=0.524 transition=fade transitionMs=650
show orion serious
orion: "(в записке) Есть тайны, которые безопаснее хранить. Спасибо вам. Молчите."
bg bg38_bereg_ozera
hide all
"📍 Берег озера, ночь"
bg bg38_bereg_ozera_left scroll=0.476 transition=fade transitionMs=650
show eva serious
"Эва стоит у воды. Где-то там, в темноте, Селена. История ещё не закончена."
"В новом учебнике на месте пятого портрета снова белое поле. Эва вкладывает туда кальку с очертаниями рамы. На обороте кто-то уже написал карандашом «Я тоже видел»."
hide all
bg bg87_art
"На кристалле Эвы осталась трещина тоньше волоса."
goto the_end

scene k4
bg bg47_zal_zvezdnogo_serdtsa
hide all
"📍 Зал Звёздного сердца"
bg bg47_zal_zvezdnogo_serdtsa_left scroll=0.476 transition=fade transitionMs=650
show eva sad
"Эва одна подносит свой кристалл к Сердцу. Звезда загорается. Кристалл Эвы гаснет, но она улыбается."
hide all
bg bg88_art
"Голоса друзей слышны за дверью. Они не успевают. Последний свет покидает кристалл."
bg bg47_zal_zvezdnogo_serdtsa
bg bg49_prazdnichnyy_pir
hide all
"📍 Праздничный пир"
bg bg49_prazdnichnyy_pir_left scroll=0.476 transition=fade transitionMs=650
show eva sad
"Эву объявляют лучшей ученицей года. Ей аплодирует весь зал, но рядом с ней пустые места. Аврора и Аларих сидят на другом конце стола."
bg bg49_prazdnichnyy_pir_right scroll=0.524 transition=fade transitionMs=650
show lumen neutral
"Люмен садится Эве на плечо."
lumen: "Свет одного горит. Свет многих греет."
if dr >= 40
  bg bg49_prazdnichnyy_pir_left scroll=0.476 transition=fade transitionMs=650
  show eva shy
  "Эва встаёт, берёт тарелку с пирогом и идёт к столу, где сидят Аврора и Аларих."
  eva: "Можно к вам?"
  "По привычке Эва щёлкает пальцами над свечой. Прозрачный камень молчит. Аврора без единого слова придвигает свою свечу, и Эва зажигает от неё фитиль."
  eva: "Я, кажется, только сейчас поняла ответ на загадку у озера."
end
goto the_end

scene k5
bg bg46_zal_serdtsa_tusklyy
hide all
"📍 Зал Звёздного сердца"
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show selena angry
"Селена касается Сердца, и свет звезды втекает в её ладони. Но удержать его она не может: свет рассыпается тысячей искр и уходит в небо."
bg bg48_spyaschaya_akademiya
hide all
"📍 Спящая академия"
"Академия засыпает. Башни покрываются инеем, лестницы замирают, свечи гаснут. Никто не пострадал, но магия замка уснула."
hide all
bg bg89_art
"Сердце спит под корнями. Мия обещает беречь росток, а Эва — вернуться."
bg bg48_spyaschaya_akademiya
bg bg50_otezd
hide all
"📍 Палуба «Альбатроса», отъезд"
bg bg50_otezd_left scroll=0.476 transition=fade transitionMs=650
show eva sad
"Всех учеников бережно отправляют по домам. Эва смотрит, как замок исчезает в тумане."
bg bg50_otezd_right scroll=0.524 transition=fade transitionMs=650
show avrora sad
avrora: "Мы вернёмся. Слышишь? Обязательно вернёмся."
bg bg01_komnata_evy
hide all
"📍 Комната Эвы в Вересковом Доле"
bg bg63_pero_lyumena
hide all
"Зима. Эва сидит у окна. На подоконнике лежит белое перо, и оно светится."
bg bg01_komnata_evy
bg bg01_komnata_evy_left scroll=0.476 transition=fade transitionMs=650
show eva light
eva: "Люмен… Значит, ещё не всё потеряно."
"Из конверта Мии выпадает засушенный листок. В каждой жилке подрагивает крошечный огонь. «Господин Лопух не спит. Думаю, он караулит весну»."
"Эва ставит на подоконник горшок с землёй и осторожно прижимает лист к поверхности."
goto the_end

scene k6
bg bg25_kabinet_rektora
hide all
"📍 Кабинет ректора"
bg bg25_kabinet_rektora_right scroll=0.524 transition=fade transitionMs=650
show orion serious
orion: "Мне жаль, Эва. Правила одинаковы для всех. Стипендия отозвана."
hide all
bg bg90_art
"В почти погасшем кристалле дрожит одна белая искра."
bg bg25_kabinet_rektora
bg bg02_ulitsa_gorodka
hide all
"📍 Улица Верескового Дола"
bg bg02_ulitsa_gorodka_right scroll=0.524 transition=fade transitionMs=650
show mama tears
"«Альбатрос» опускается над родным городком. На пороге стоит мама."
mama: "Ты дома. Это главное."
bg bg01_komnata_evy
hide all
"📍 Комната Эвы"
bg bg01_komnata_evy_left scroll=0.476 transition=fade transitionMs=650
show eva light
"Каждую неделю приходят письма от Авроры и Алариха. Эва снова открывает «Основы светлой магии»."
eva: "В следующем году я поступлю снова. И на этот раз — не одна."
"На полях учебника вспыхивает белая искра. Она катится по строчке до первого незнакомого слова и терпеливо ждёт."
"Эва берёт карандаш. На этот раз у неё впереди целый год."
bg bg01_komnata_evy_right scroll=0.524 transition=fade transitionMs=650
show mama neutral
mama: "Ты узнала, с чего начинать."
goto the_end

scene m28_peace
bg bg46_zal_serdtsa_tusklyy_left scroll=0.476 transition=fade transitionMs=650
show eva neutral
eva: "Если дар вашей мамы будет в ваших руках, сможет ли она отдать его тому, кто ей дорог?"
bg bg46_zal_serdtsa_tusklyy_right scroll=0.524 transition=fade transitionMs=650
show selena neutral
selena: "Я так долго боялась, что она его потеряет. И забыла, что она могла захотеть им поделиться."
"Селена стирает знак затмения."
set x_peace = 1
goto m29

scene the_end
hide all
"Итог: Знания {zn}, Дружба {dr}, звёздных ключей {keys}, замечаний {remarks}."
"Конец. Чтобы пройти историю заново, нажмите 🔄 вверху экрана."

`;
