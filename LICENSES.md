# Image sources and licenses - current review edition

Eleven actual supplied/local image files are used: ten project captures/creative frames and the metadata-free author portrait. No substitute stock image or generated screenshot was added. docs/asset-manifest.json records filenames, output paths, dimensions, processing and hashes.

## Project captures

Source: images supplied by Aruzhan in the referenced conversation and matching original screenshots on the local Desktop. The seven previously included project captures are unchanged. Three mobile-interface captures are now included as the user requested actual project images; previous omission decisions are archived under docs/evidence/historical/. Their local originals may have higher dimensions than the previously inventoried chat-resized versions, so hashes are recorded separately.

| Work | Website files | Ownership / use description |
| --- | --- | --- |
| Smart Campus | smart-campus.png | User-supplied interface capture; project icons credited below |
| AutoShop | autoshop-catalogue.png, autoshop-product.png | Team interface capture; product-photo attributions below |
| Lucy Bloom | lucy-bloom-woodland.jpg, lucy-bloom-closeup.jpg | Collaborative AI-assisted Higgsfield SOUL CAMP concept; no exclusive authorship or award claim |
| Valerie | valerie-street.jpg, valerie-portrait.jpg | Separate unofficial AI cinematic concept; no Rockstar Games affiliation |
| Favorites Navigator | favorites-collection.png, favorites-featured.png | User's application UI; embedded movie posters are third-party works, not student-created art |
| Music Player | music-player.png | User's interface study; embedded Rick Astley imagery is third-party work; no audio included |

Files above are under src/assets/projects/. No blanket open license is granted for supplied artwork. Exact poster/photo creators and reuse licenses for embedded movie/music imagery were not provided. This uncertainty is recorded, not converted into a false permission claim. The public portfolio credits distinguish interface work from embedded artwork. Review this attribution and publication choice before release.

## AutoShop embedded photographs

Matched visually to the uploaded catalogue/product screenshots and to `docs/PHOTO_CREDITS.md` in the existing `adjansxzd/bis-autoshop` repository. Each linked Wikimedia Commons description page was opened and its author/license checked on 6 December 2026. Catalogue visible images include AC-010, AC-009, AC-008, AC-007, partial AC-005, AC-004 and AC-003; AC-006 uses a non-photo placeholder.

The AutoShop source resized/cropped the photos to 800 × 600. This update copies the supplied screenshot files byte-for-byte: no image editing. The embedded photo portions and adaptations retain the indicated licenses, including ShareAlike where required. The collection does not claim ownership of those photos. Attribution does not imply endorsement. The UI can label a Baseus product while showing an illustrative Ugreen image; the portfolio makes no claim that it is an exact product photograph.

| Photograph | Author | License |
| --- | --- | --- |
| [Ugreen car charger USB-C USB-A 30W 25845.jpg](https://commons.wikimedia.org/wiki/File:Ugreen_car_charger_USB-C_USB-A_30W_25845.jpg) | Qurren | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [Fancy Ice Scraper.png](https://commons.wikimedia.org/wiki/File:Fancy_Ice_Scraper.png) | Brandenads | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| [Booster cables.jpg](https://commons.wikimedia.org/wiki/File:Booster_cables.jpg) | Qurren | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Compressor Tire Pump Tyre Pump Edited 2020](https://commons.wikimedia.org/wiki/File:Compressor_Tire_Pump_Tyre_Pump_Edited_2020_(49906791062).jpg) | Tool Dude8mm / [Mechanical Caveman](https://www.mechanicalcaveman.com/) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| [Triangle de présignalisation.JPG](https://commons.wikimedia.org/wiki/File:Triangle_de_pr%C3%A9signalisation.JPG) | Roulex 45 | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Car universal holder for smartphones and phablets, Oude Pekela (2018) 04.jpg](https://commons.wikimedia.org/wiki/File:Car_universal_holder_for_smartphones_and_phablets,_Oude_Pekela_(2018)_04.jpg) | Donald Trung Quoc Don (Chữ Hán: 徵國單) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [Tailored-rubber-mats-moulded-car-mats.jpg](https://commons.wikimedia.org/wiki/File:Tailored-rubber-mats-moulded-car-mats.jpg) | Keystones | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |

The same credits are available to visitors under Privacy → Image sources & credits, so attribution travels with an upload of `src/` alone.

## Other assets

- `src/assets/favicon.svg`: existing TSIS monogram retained; original repository asset, no new third-party graphic added.
- Fonts: local system UI and Georgia/Times fallback stacks; no font files redistributed or fetched.
- Icons: CSS menu marks and text plus sign authored in the site. No new icon pack.
- Smart Campus screenshot includes the project’s existing interface icons; related project uses Lucide (ISC, with Feather-derived icons under MIT). The installed package license is included unchanged as `src/assets/LUCIDE-LICENSE.txt` and linked from the on-site credits. Source: existing Smart Campus repository and https://github.com/lucide-icons/lucide/blob/main/LICENSE . No separate icon files copied.
- Site code/text: existing TSIS work updated with AI assistance; no blanket license granted to third-party materials.

## Author portrait added in this revision

- Source: IMG_0316.jpg, provided in the referenced chat and explicitly chosen in the current request.
- Output: src/assets/portrait.jpg. Subject: Aruzhan Altynbekova. Photographer/copyright owner was not separately identified; no open reuse license is asserted. User requested use on her portfolio.
- Processing: EXIF orientation applied, resized to 1120 x 1600, fresh RGB image encoded as JPEG without EXIF/GPS/comments. Pixel content otherwise unchanged. Original file not included.
- The output SHA-256 and original input SHA-256 are in docs/asset-manifest.json. Unlike the seven inherited captures, the portrait is intentionally not byte-identical to its input.
- Existing external-photo attribution findings above are inherited records, not new web verification in this revision.
