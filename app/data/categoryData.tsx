import type { Category, FeaturedCategory, LocalizedText } from '@/app/types/categoryTypes';

import tiramisuCrepe from "@/app/assets/tiramisu.jpg";
import cremeBruleeCrepe from "@/app/assets/Whole Cake Heads-on.jpg";
import raspberryCrepe from "@/app/assets/raspberry-almond-mille-crepe.png";
import succes from "@/app/assets/succes.jpg";
import ajloun from "@/app/assets/OrangeBlossom.jpg";
import seasonal from "@/app/assets/lemon-basil.png";
import strawberryLychee from "@/app/assets/StrawberryMilleCrepe.jpg"
import coconutCrepe from "@/app/assets/coconutmille.jpg";
import troisCrepe from "@/app/assets/Trois.jpg";
import aswad from "@/app/assets/Aswad.jpg";
import carrotCake from "@/app/assets/CarrotCake.jpg";
import chocolateNoir from "@/app/assets/ChocolateNoir.jpg";
import bananaCake from "@/app/assets/dulceAndBanana.png";
import chocolateMousse from "@/app/assets/chocolate-mousse.jpeg";
import coconutCake from "@/app/assets/coconut-cake.png";
import confettiCake from "@/app/assets/funfetti1.jpg";
import appleTarteTatinCrepe from "@/app/assets/AppleTarteTatin.jpg";
import caramelPumpkinCrepe from "@/app/assets/PumpkinCaramel.jpg";
import rummanCrepe from "@/app/assets/Saffron.jpg";
import Nukumori from "@/app/assets/Nukumori.jpg";
import MontBlanc from "@/app/assets/MontBlanc.jpg";
import { sizeOptions } from "@/app/data/sizes";

// ── RE-EXPORT TYPES ────────────────────────────────────────────────────────
export type { Category, FeaturedCategory, LocalizedText };
export type { QuantityOption, Variation, CategoryItem, ItemImage } from '@/app/types/categoryTypes';

/** Shorthand for building a bilingual string. */
const t = (en: string, ar: string): LocalizedText => ({ en, ar });


// ── CATEGORIES ─────────────────────────────────────────────────────────────

export const categories: Category[] = [

    // ━━ MILLE CRÊPE CAKES ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    {
        id: "mille-crepe-cakes",
        name: t("Mille Crêpe Cakes", "كيك ميل كريب"),
        image: ajloun,
        description: t(
            "Twenty paper-thin crêpe layers. Each cake assembled to order.",
            "عشرون طبقة رقيقة كورق الكريب. كل كيكة تُجمَّع حسب الطلب."
        ),
        items: [
            {
                id: "creme-brulee-crepe",
                itemName: t("Vanilla Bean & Burnt Sugar Mille Crêpe", "ميل كريب فانيليا وسكر مكرمل"),
                itemDescription: t(
                    "Silky vanilla custard layers with a crisp brûléed top.",
                    "طبقات كريمة فانيليا حريرية مع طبقة علوية مقرمشة محروقة بالكراميل."
                ),
                images: [{ src: cremeBruleeCrepe, isPrimary: true }],
                quantityOptions: sizeOptions({ large: 55, medium: 47, le_petit: 40 }),
                ingredients: t("Flour, sugar, milk, cream, butter, eggs, vanilla bean", "طحين، سكر، حليب، كريمة، زبدة، بيض، حبة فانيليا"),
                allergens: t("Gluten, dairy, eggs", "غلوتين، ألبان، بيض"),
                seasonal: false,
                weight: t("", ""),
                variations: [],
            },
            {
                id: "aswad-crepe",
                itemName: t("Aswad — Dark Chocolate Mille Crêpe", "أسود — ميل كريب بالشوكولاتة الداكنة"),
                itemDescription: t(
                    "Twenty layers of dark chocolate crêpe bound by Belcolade three-chocolate diplomat cream — 62% cocoa, built on a hidden malted dairy signature. Hand-finished chocolate cap, gold-brushed curls.",
                    "عشرون طبقة من كريب الشوكولاتة الداكنة مع كريمة دبلومات بثلاث شوكولاتات من بلكولاد — ٦٢٪ كاكاو، مبنية على نكهة الحليب المملّح الخفية. غطاء شوكولاتة مصنوع يدويًا مع لفائف مطليّة بالذهب."
                ),
                images: [{ src: aswad, isPrimary: true }],
                quantityOptions: sizeOptions({ large: 63, medium: 54, le_petit: 47 }),
                ingredients: t(
                    "Flour, sugar, milk, butter, eggs, Belcolade dark chocolate (Noir D600 60%), Belcolade milk chocolate (Selection Lait P370 38%), Belcolade dark chocolate (Amber E740 74%), heavy cream, cocoa powder, toasted skim-milk powder, non-diastatic barley malt, fleur de sel",
                    "طحين، سكر، حليب، زبدة، بيض، شوكولاتة داكنة بلكولاد (نوار D600 ٦٠٪)، شوكولاتة حليب بلكولاد (سيليكشن ليه P370 ٣٨٪)، شوكولاتة داكنة بلكولاد (أمبر E740 ٧٤٪)، كريمة ثقيلة، مسحوق كاكاو، مسحوق حليب خالي الدسم محمّص، شعير غير مُنبت، ملح فلور دو سيل"
                ),
                allergens: t(
                    "Gluten, dairy, eggs, soy (chocolate — check supplier), barley (gluten)",
                    "غلوتين، ألبان، بيض، صويا (الشوكولاتة — يُرجى التأكد من المورد)، شعير (غلوتين)"
                ),
                seasonal: false,
                weight: t("", ""),
                variations: [],
            },
            {
                id: "nukumori-crepe",
                itemName: t("Nukumori — Milk Chocolate Namelaka Mille Crêpe", "نوكوموري — ميل كريب بشوكولاتة الحليب والناميلاكا"),
                itemDescription: t(
                    "Twenty layers of brown-butter chocolate crêpe with a Belcolade milk chocolate diplomat — a touch of dark, toasted milk, malt and Madagascar vanilla. A hidden namelaka seam at the center. Crowned with glossy malted milk chocolate namelaka, toasted milk crumb and sea salt.",
                    "عشرون طبقة من كريب الشوكولاتة بالزبدة المحمّصة مع كريمة دبلومات بشوكولاتة الحليب من بلكولاد — لمسة من الشوكولاتة الداكنة، حليب محمّص، مالت وفانيلا مدغشقر. طبقة ناميلاكا مخفية في المنتصف، وتاج من ناميلاكا شوكولاتة الحليب اللامعة مع فتات الحليب المحمّص ورشّة من ملح البحر."
                ),
                images: [{ src: Nukumori, isPrimary: true }],
                quantityOptions: sizeOptions({ large: 63, medium: 54, le_petit: 47 }),
                ingredients: t(
                    "Flour, sugar, milk, butter, eggs, Belcolade milk chocolate (Selection Lait P370 38%), dark chocolate 66%, heavy cream, crème fraîche, cocoa powder, cornstarch, toasted skim-milk powder, non-diastatic barley malt, Madagascar vanilla, glucose syrup, gelatin, cocoa butter, sea salt",
                    "طحين، سكر، حليب، زبدة، بيض، شوكولاتة حليب بلكولاد (سيليكشن ليه P370 ٣٨٪)، شوكولاتة داكنة ٦٦٪، كريمة ثقيلة، كريم فريش، مسحوق كاكاو، نشا الذرة، مسحوق حليب خالي الدسم محمّص، مالت شعير غير إنزيمي، فانيلا مدغشقر، شراب الجلوكوز، جيلاتين، زبدة الكاكاو، ملح البحر"
                ),
                allergens: t(
                    "Gluten, dairy, eggs, soy (chocolate — check supplier), barley (gluten)",
                    "غلوتين، ألبان، بيض، صويا (الشوكولاتة — يُرجى التأكد من المورد)، شعير (غلوتين)"
                ),
                seasonal: false,
                weight: t("", ""),
                variations: [],
            },
            {
                id: "tiramisu-crepe",
                itemName: t("Tiramisu Mille Crêpe", "ميل كريب تيراميسو"),
                itemDescription: t(
                    "Twenty chocolate espresso crêpes, espresso-soaked sponge, and sabayon-mascarpone cream. Finished with cocoa.",
                    "عشرون طبقة كريب بالشوكولاتة والإسبريسو، مع إسفنجية منقوعة بالإسبريسو وكريمة سابايون-ماسكاربوني. تُنهى بالكاكاو."
                ),
                images: [{ src: tiramisuCrepe, isPrimary: true }],
                quantityOptions: sizeOptions({ large: 63, medium: 54, le_petit: 47 }),
                ingredients: t("Flour, sugar, milk, butter, eggs, mascarpone, coffee", "طحين، سكر، حليب، زبدة، بيض، ماسكاربوني، قهوة"),
                allergens: t("Gluten, dairy, eggs", "غلوتين، ألبان، بيض"),
                seasonal: false,
                weight: t("", ""),
                variations: [],
            },
            {
                id: "succes-praline-crepe",
                itemName: t("Succès Praliné Mille Crêpe", "ميل كريب سوكسيه برالينيه"),
                itemDescription: t(
                    "Twenty layers of brown butter crêpes filled with almond and hazelnut praliné diplomat cream. A praliné crémeux ribbon is piped over a joconde disc insert, finished with crushed praliné and whole hazelnuts. Set overnight.",
                    "عشرون طبقة كريب بالزبدة المحمّرة، محشوة بكريمة دبلومات البرالينيه باللوز والبندق. تُضاف طبقة كريمو برالينيه فوق قرص جوكوندا، وتُنهى بالبرالينيه المطحون وحبات بندق كاملة. تُترك لترتاح ليلة كاملة."
                ),
                images: [{ src: succes, isPrimary: true }],
                quantityOptions: sizeOptions({ large: 63, medium: 54, le_petit: 47 }),
                ingredients: t("Flour, almond flour, sugar, milk, butter, eggs, hazelnuts, almonds", "طحين، طحين لوز، سكر، حليب، زبدة، بيض، بندق، لوز"),
                allergens: t("Gluten, dairy, eggs, tree nuts", "غلوتين، ألبان، بيض، مكسرات"),
                seasonal: false,
                weight: t("", ""),
                variations: [],
            },
            {
                id: "orange-blossom-crepe",
                itemName: t("Ajloun: Orange Blossom & Pistachio Mille Crêpe", "عجلون: ميل كريب مزهر وفستق حلبي"),
                itemDescription: t(
                    "Twenty layers of olive oil crêpes scented with orange blossom water and ground mastic, filled with labneh diplomat cream. Finished with warm Ajloun honey, crushed pistachio, and dried rose petals. Set overnight.",
                    "عشرون طبقة كريب بزيت الزيتون معطرة بماء الزهر والمستكة المطحونة، محشوة بكريمة دبلومات اللبنة. تُنهى بعسل عجلون الدافئ، والفستق المطحون، وبتلات الورد المجففة. تُترك لترتاح ليلة كاملة."
                ),
                images: [{ src: ajloun, isPrimary: true }],
                quantityOptions: sizeOptions({ large: 58, medium: 50, le_petit: 43 }),
                ingredients: t(
                    "Flour, olive oil, orange blossom water, mastic, sugar, milk, eggs, labneh, butter, pistachio, honey, rose petals",
                    "طحين، زيت زيتون، ماء زهر، مستكة، سكر، حليب، بيض، لبنة، زبدة، فستق، عسل، بتلات ورد"
                ),
                allergens: t("Gluten, dairy, eggs, tree nuts", "غلوتين، ألبان، بيض، مكسرات"),
                seasonal: false,
                weight: t("", ""),
                variations: [],
            },
            {
                id: "strawberry-lychee-hibiscus-crepe",
                itemName: t("Strawberry, Lychee & Hibiscus Mille Crêpe", "ميل كريب الفراولة والليتشي والكركديه"),
                itemDescription: t(
                    "Twenty layers of strawberry yogurt crêpes, filled with strawberry and lychee diplomat cream and a set hibiscus gel core. Finished with a fresh strawberry compote glaze and freeze-dried strawberry. Set overnight.",
                    "عشرون طبقة كريب بزبادي الفراولة، محشوة بكريمة دبلومات الفراولة والليتشي وقلب هلامي من الكركديه. تُنهى بتغليف كومبوت الفراولة الطازجة وفراولة مجففة بالتجميد. تُترك لترتاح ليلة كاملة."
                ),
                images: [{ src: strawberryLychee, isPrimary: true }],
                quantityOptions: sizeOptions({ large: 63, medium: 54, le_petit: 47 }),
                ingredients: t(
                    "Flour, eggs, milk, yogurt, strawberry, lychee, hibiscus, cream, butter, sugar, vanilla, rose water, lemon",
                    "طحين، بيض، حليب، زبادي، فراولة، ليتشي، كركديه، كريمة، زبدة، سكر، فانيليا، ماء ورد، ليمون"
                ),
                allergens: t("Gluten, dairy, eggs", "غلوتين، ألبان، بيض"),
                seasonal: false,
                weight: t("", ""),
                variations: [],
            },
            {
                id: "coconut-crepe",
                itemName: t("Coconut, Passion Fruit & Mango Mille Crêpe", "ميل كريب جوز الهند, فاكهة الباشن(مس فلورا) والمانجو"),
                itemDescription: t(
                    "Delicate coconut crêpe layers with coconut diplomat cream, passion fruit accents, and a glossy mango glaze.",
                    "طبقات كريب جوز الهند الرقيقة مع كريمة دبلومات جوز الهند، لمسات فاكهة الباشن، وتغليف لامع من المانجو."
                ),
                images: [{ src: coconutCrepe, isPrimary: true }],
                quantityOptions: sizeOptions({ large: 63, medium: 54, le_petit: 47 }),
                ingredients: t("Flour, sugar, milk, cream, butter, eggs, coconut, passion fruit, mango", "طحين، سكر، حليب، كريمة، زبدة، بيض، جوز الهند، فاكهة الباشن، مانجو"),
                allergens: t("Gluten, dairy, eggs", "غلوتين، ألبان، بيض"),
                seasonal: true,
                weight: t("", ""),
                variations: [],

            },
            {
                id: "trois-crepe",
                itemName: t("Trois — Three Chocolate Mille Crêpe", "تروا — ميل كريب ٣ شوكولاتة"),
                itemDescription: t(
                    "Three chocolates walked from bitter to soft — dark, toasted milk, caramelized white. A raspberry seam where the dark zone ends. A feuilletine disc that announces itself only when the knife goes through.",
                    "ثلاث شوكولاتات تنتقل من المرارة إلى النعومة — داكنة، حليب محمّص، وبيضاء مكرملة. خط من التوت حيث تنتهي منطقة الشوكولاتة الداكنة. قرص فوييتين مقرمش لا يُكتشف إلا عند قطع الكيكة."
                ),
                images: [{ src: troisCrepe, isPrimary: true }],
                quantityOptions: sizeOptions({ large: 63, medium: 54, le_petit: 47 }),
                ingredients: t(
                    "Flour, sugar, milk, butter, eggs, dark chocolate, milk chocolate, caramelized white chocolate, heavy cream, freeze-dried raspberry, feuilletine, cocoa powder, fleur de sel",
                    "طحين، سكر، حليب، زبدة، بيض، شوكولاتة داكنة، شوكولاتة حليب، شوكولاتة بيضاء مكرملة، كريمة ثقيلة، توت مجفف بالتجميد، فوييتين، مسحوق كاكاو، ملح فلور دو سيل"
                ),
                allergens: t(
                    "Gluten, dairy, eggs, soy (caramelized white chocolate — check supplier)",
                    "غلوتين، ألبان، بيض، صويا (الشوكولاتة البيضاء المكرملة — يُرجى التأكد من المورد)"
                ),
                seasonal: false,
                weight: t("", ""),
                variations: [],
            },
            {
                id: "apple-tarte-tatin-crepe",
                itemName: t(
                    "Apple Tarte Tatin Mille Crêpe",
                    "ميل كريب تارت تاتان بالتفاح"
                ),
                itemDescription: t(
                    "Twenty brown-butter crêpes layered with tarte-tatin apple diplomat cream, with three layers enriched with finely diced apples sautéed in cider caramel. Finished with a central tarte-tatin apple cap glazed with cider caramel and framed by a three-spice streusel ring.",
                    "عشرون طبقة من كريب الزبدة المحمّرة تتخللها كريمة دبلومات بتفاح تارت تاتان، منها ثلاث طبقات غنية بمكعبات التفاح الصغيرة المشوّحة بكراميل السايدر. تُزيّن بطبقة دائرية من تفاح تارت تاتان في الوسط، ملمّعة بكراميل السايدر ومحاطة بحلقة من فتات الستروزل بثلاثة أنواع من البهار."
                ),
                images: [{ src: appleTarteTatinCrepe, isPrimary: true }],
                quantityOptions: sizeOptions({ large: 63, medium: 54, le_petit: 47 }),
                ingredients: t(
                    "Flour, sugar, milk, butter, eggs, cream, apples, cider, spices",
                    "طحين، سكر، حليب، زبدة، بيض، كريمة، تفاح، سايدر، بهار"
                ),
                allergens: t("Gluten, dairy, eggs", "غلوتين، ألبان، بيض"),
                seasonal: false,
                weight: t("", ""),
                variations: [],
            },
            {
                id: "caramel-pumpkin-crepe",
                itemName: t("Caramel Pumpkin Mille Crêpe", "ميل كريب الكراميل والقرع"),
                itemDescription: t(
                    "Delicate layers of crêpes filled with a cream of pumpkin and dark caramel, with a concentrated band of pumpkin caramel at its heart. Crowned with mascarpone, a ribbon of praline caramel, and sablé pecans.",
                    "طبقات كريب رقيقة محشوة بكريمة القرع والكراميل الداكن، وفي قلبها طبقة مركّزة من القرع والكراميل. متوّجة بالماسكاربوني، وشريط من كراميل البرالين، وحبّات البيكان المكرملة."
                ),
                images: [{ src: caramelPumpkinCrepe, isPrimary: true }],
                quantityOptions: sizeOptions({ large: 63, medium: 54, le_petit: 47 }),
                ingredients: t(
                    "Flour, sugar, milk, cream, butter, eggs, pumpkin, caramel, white chocolate, condensed milk, mascarpone, labneh, pecans, gelatin",
                    "طحين، سكر، حليب، قشطة، زبدة، بيض، قرع، كراميل، شوكولاتة بيضاء، حليب مكثّف، ماسكاربوني، لبنة، بيكان، جيلاتين"
                ),
                allergens: t("Gluten, dairy, eggs, nuts", "غلوتين، ألبان، بيض، مكسرات"),
                seasonal: true,
                weight: t("", ""),
                variations: [],
            },
            {
                id: "rumman-crepe",
                itemName: t("Rumman — Saffron, Rose & Pomegranate Mille Crêpe", "رمّان — ميل كريب الزعفران والورد والرمّان"),
                itemDescription: t(
                    "Pomegranate cream beneath saffron and rose, a ruby pomegranate heart, crowned with sugared walnuts and barberries.",
                    "كريمة الرمّان تحت كريمة الزعفران والورد، وقلبٌ ياقوتي من الرمّان، تتوّجها حبّات جوز مُسكّرة وزرشك."
                ),
                images: [{ src: rummanCrepe, isPrimary: true }],
                quantityOptions: sizeOptions({ large: 63, medium: 54, le_petit: 47 }),
                ingredients: t(
                    "Flour, cornstarch, sugar, milk, milk powder, cream, butter, eggs, saffron, rose water, pomegranate juice, lemon, gelatin, pectin, walnuts, barberries, rose petals, cocoa butter",
                    "طحين، نشا الذرة، سكر، حليب، حليب بودرة، كريمة، زبدة، بيض، زعفران، ماء ورد، عصير رمّان، ليمون، جيلاتين، بكتين، جوز، زرشك، بتلات ورد، زبدة كاكاو"
                ),
                allergens: t("Gluten, dairy, eggs, tree nuts (walnuts)", "غلوتين، ألبان، بيض، مكسرات (جوز)"),
                seasonal: true,
                weight: t("", ""),
                variations: [],
            },
            {
                id: "mont-blanc-crepe",
                itemName: t("Mont Blanc — Chestnut & Quince Mille Crêpe", "مون بلان — ميل كريب بالكستناء والسفرجل"),
                itemDescription: t(
                    "Twenty layers of brown-butter crêpe with a light chestnut diplomat and two thin lines of slow-cooked quince. A roasted chestnut seam at the center. Crowned with fine chestnut vermicelli touched with cinnamon, a marron glacé and a cube of quince.",
                    "عشرون طبقة من الكريب بالزبدة المحمّصة مع كريمة دبلومات خفيفة بالكستناء وخيطين رفيعين من السفرجل المطهو ببطء. طبقة من الكستناء المحمّصة في المنتصف، وتاج من خيوط الكستناء الناعمة بلمسة قرفة، مع كستناء مسكّرة ومكعّب من السفرجل."
                ),
                images: [{ src: MontBlanc, isPrimary: true }],
                quantityOptions: sizeOptions({ large: 63, medium: 54, le_petit: 47 }),
                ingredients: t(
                    "Chestnuts, flour, cornstarch, sugar, milk, toasted milk powder, butter, eggs, heavy cream, quince, lemon juice, glucose syrup, vanilla, gelatin, cinnamon, powdered sugar, citric acid, sea salt",
                    "كستناء، طحين، نشا الذرة، سكر، حليب، مسحوق حليب محمّص، زبدة، بيض، كريمة ثقيلة، سفرجل، عصير ليمون، شراب الجلوكوز، فانيلا، جيلاتين، قرفة، سكر بودرة، حمض الستريك، ملح البحر"
                ),
                allergens: t(
                    "Gluten, dairy, eggs, tree nuts (chestnut)",
                    "غلوتين، ألبان، بيض، مكسرات (كستناء)"
                ),
                seasonal: true,
                weight: t("", ""),
                variations: [],
            },
            // {
            //     id: "raspberry-almond-crepe",
            //     itemName: t("Raspberry Almond & White Chocolate Mille Crêpe", "ميل كريب التوت واللوز والشوكولاتة البيضاء"),
            //     itemDescription: t(
            //         "Delicate layers of crêpes filled with almond cream, tangy raspberry compote, and a luscious white chocolate ganache.",
            //         "طبقات كريب رقيقة محشوة بكريمة اللوز، وكومبوت التوت المنعش، وغاناش الشوكولاتة البيضاء الغنية."
            //     ),
            //     images: [{ src: raspberryCrepe, isPrimary: true }],
            //     quantityOptions: sizeOptions({ large: 63, medium: 54, le_petit: 47 }),
            //     ingredients: t("Flour, sugar, milk, butter, eggs, mascarpone, white chocolate, raspberry, almond", "طحين، سكر، حليب، زبدة، بيض، ماسكاربوني، شوكولاتة بيضاء، توت، لوز"),
            //     allergens: t("Gluten, dairy, eggs, nuts", "غلوتين، ألبان، بيض، مكسرات"),
            //     seasonal: false,
            //     weight: t("", ""),
            //     variations: [],
            // },
        ],
    },

    // ━━ SIGNATURE CAKES ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    {
        id: "tiered-cakes",
        name: t("Signature Cakes", "الكيكات المميزة"),
        image: carrotCake,
        description: t("Layered, tailored, and uniquely unforgettable.", "طبقات مصممة بعناية، لا تُنسى بتفردها."),
        items: [
            {
                id: "carrot-pecan-cake",
                itemName: t("Brown Butter Carrot & Pecan Cake", "كيك الجزر والبيكان بالزبدة المحمّرة"),
                itemDescription: t(
                    "Three-layer spiced carrot cake made with brown butter, dual-cut carrots, toasted pecans, and a lactic-forward mascarpone–cream cheese frosting. Finished with honey carrot soak, a white chocolate feuilletine crunch, and crisp carrot curls.",
                    "كيك جزر متبّل من ثلاث طبقات، مُحضّر بالزبدة المحمّرة، وجزر مقطّع بطريقتين، وبيكان محمّص، مع كريمة تغطية من الماسكاربوني وجبنة الكريمة ذات النكهة اللبنية. يُنهى بنقيع الجزر بالعسل، وطبقة مقرمشة من فوييتين الشوكولاتة البيضاء، وشرائح جزر مقرمشة."
                ),
                images: [{ src: carrotCake, isPrimary: true }],
                quantityOptions: [
                    { quantity: t("3 layer 8 inch serves generous 10-12", "3 طبقات، 8 إنش — يكفي 10 إلى 12 شخصًا بسخاء"), price: "65 JOD" },
                ],
                ingredients: t("Flour, almond, sugar, butter, eggs, buttermilk, carrots, pecans, cream cheese, mascarpone", "طحين، لوز، سكر، زبدة، بيض، حليب مخيض، جزر، بيكان، جبنة كريمة، ماسكاربوني"),
                allergens: t("Gluten, dairy, eggs, nuts", "غلوتين، ألبان، بيض، مكسرات"),
                seasonal: false,
                weight: t("3 layer 8 inch", "3 طبقات، 8 إنش"),
                variations: [],
            },
            {
                id: "chocolate-noir",
                itemName: t("Chocolate Noir", "شوكولاتة نوار"),
                itemDescription: t(
                    "Three layers of dark chocolate olive oil cake with cardamom, filled with whipped miso chocolate ganache and a caramel feuilletine crunch. Finished with a feuilletine crust, cocoa dusting, and fleur de sel.",
                    "ثلاث طبقات من كيك الشوكولاتة الداكنة بزيت الزيتون والهيل، محشوة بغاناش الشوكولاتة والميسو المخفوق وطبقة مقرمشة من الكراميل والفوييتين. تُنهى بقشرة فوييتين، ورشة كاكاو، وملح فلور دو سيل."
                ),
                images: [{ src: chocolateNoir, isPrimary: true }],
                quantityOptions: [
                    { quantity: t("3 layer 8 inch serves generous 10-12", "3 طبقات، 8 إنش — يكفي 10 إلى 12 شخصًا بسخاء"), price: "70 JOD" },
                ],
                ingredients: t(
                    "Flour, cocoa, chocolate, sugar, olive oil, eggs, buttermilk, miso, cream, labneh, feuilletine, cardamom, malt, milk powder",
                    "طحين، كاكاو، شوكولاتة، سكر، زيت زيتون، بيض، حليب مخيض، ميسو، كريمة، لبنة، فوييتين، هيل، شعير محمّص، حليب بودرة"
                ),
                allergens: t("Gluten, dairy, eggs, soy", "غلوتين، ألبان، بيض، صويا"),
                seasonal: false,
                weight: t("3 layer 8 inch", "3 طبقات، 8 إنش"),
                variations: [],
            },
            {
                id: "white-velvet-cake",
                itemName: t("White Velvet Cake", "كيك المخمل الأبيض"),
                itemDescription: t(
                    "Soft, fluffy vanilla bean cake with a tender velvet crumb, filled with a light mascarpone whipped cream and frosted in silky French buttercream. Available with rainbow confetti sprinkles for celebrations.",
                    "كيك فانيليا طري وهش بقوام مخملي ناعم، محشو بكريمة ماسكاربوني مخفوقة خفيفة ومغطى بكريمة زبدة فرنسية حريرية. متوفر برشات كونفيتي ملونة للاحتفالات."
                ),
                images: [{ src: confettiCake, isPrimary: true }],
                quantityOptions: [
                    { quantity: t("3 layer 8 inch", "3 طبقات، 8 إنش"), price: "55 JOD" },
                ],
                ingredients: t("Flour, sugar, milk, butter, eggs, vanilla bean, mascarpone", "طحين، سكر، حليب، زبدة، بيض، حبة فانيليا، ماسكاربوني"),
                allergens: t("Gluten, dairy, eggs", "غلوتين، ألبان، بيض"),
                seasonal: false,
                weight: t("3 layer 8 inch", "3 طبقات، 8 إنش"),
                variations: [
                    {
                        id: "confetti-celebration",
                        name: t("Confetti — For Celebrations", "كونفيتي — للاحتفالات"),
                        description: t(
                            "Rainbow confetti sprinkles baked into the batter for a festive touch.",
                            "رشات كونفيتي ملونة مخبوزة داخل العجين للمسة احتفالية."
                        ),
                        price: "",
                        images: [confettiCake],
                    },
                ],
            },
            {
                id: "coconut-cake",
                itemName: t("Coconut Passion Fruit Dream Cake", "كيك أحلام جوز الهند وفاكهة الباشن"),
                itemDescription: t(
                    "Soft coconut cake layered with German buttercream, passion fruit filling and finished with toasted coconut flakes.",
                    "كيك جوز الهند الطري، مطبّق بكريمة الزبدة الألمانية، وحشوة فاكهة الباشن، ويُنهى برقائق جوز الهند المحمّصة."
                ),
                images: [{ src: coconutCake, isPrimary: true }],
                quantityOptions: [
                    { quantity: t("3 layer 8 inch", "3 طبقات، 8 إنش"), price: "65 JOD" },
                ],
                ingredients: t("Flour, sugar, milk, butter, eggs, coconut, passion fruit", "طحين، سكر، حليب، زبدة، بيض، جوز الهند، فاكهة الباشن"),
                allergens: t("Gluten, dairy, eggs", "غلوتين، ألبان، بيض"),
                seasonal: false,
                weight: t("3 layer 8 inch", "3 طبقات، 8 إنش"),
                variations: [],
            },
            {
                id: "banana-nut-cake",
                itemName: t("Dulce and Banana", "دولسي والموز"),
                itemDescription: t(
                    "A moist banana sponge studded with toasted pecans, layered with banana pudding filling and finished with a tangy cream cheese frosting and dulce de leche glaze.",
                    "إسفنجية موز رطبة مرصّعة بالبيكان المحمّص، مطبّقة بحشوة بودينغ الموز، وتُنهى بكريمة تغطية جبنة الكريمة المنعشة وتغليف الدولسي دي ليتشي."
                ),
                images: [{ src: bananaCake, isPrimary: true }],
                quantityOptions: [
                    { quantity: t("3 layer rectangular (6×6×12 inch)", "3 طبقات، مستطيلة (6×6×12 إنش)"), price: "65 JOD" },
                ],
                ingredients: t("Flour, sugar, milk, butter, eggs, pecans, banana, cream cheese, dulce de leche", "طحين، سكر، حليب، زبدة، بيض، بيكان، موز، جبنة كريمة، دولسي دي ليتشي"),
                allergens: t("Gluten, dairy, eggs, nuts", "غلوتين، ألبان، بيض، مكسرات"),
                seasonal: false,
                weight: t("3 layer rectangular", "3 طبقات، مستطيلة"),
                variations: [],
            },
            {
                id: "mikes-lemonade",
                itemName: t("Lemon Mascarpone Olive Oil Cake", "كيك زيت الزيتون بالليمون والماسكاربوني"),
                itemDescription: t(
                    "Moist olive oil cake with zesty lemon curd, vanilla bean mascarpone frosting, and lemon basil sugar.",
                    "كيك زيت زيتون رطب مع كريمة الليمون المنعشة، وكريمة تغطية ماسكاربوني بحبة الفانيليا، وسكر الليمون والريحان."
                ),
                images: [{ src: seasonal, isPrimary: true }],
                quantityOptions: [
                    { quantity: t("3 layer 8 inch — serves 10–12", "3 طبقات، 8 إنش — يكفي 10 إلى 12 شخصًا"), price: "65 JOD" },
                ],
                ingredients: t("Flour, sugar, olive oil, eggs, mascarpone, lemon, basil", "طحين، سكر، زيت زيتون، بيض، ماسكاربوني، ليمون، ريحان"),
                allergens: t("Gluten, dairy, eggs", "غلوتين، ألبان، بيض"),
                seasonal: false,
                weight: t("2 layer 8 inch — serves 10–12", "طبقتان، 8 إنش — يكفي 10 إلى 12 شخصًا"),
                variations: [],
            },
            {
                id: "chocolate-mousse",
                itemName: t("King's Crown Cake", "كيك تاج الملك"),
                itemDescription: t("Chocolate Mousse Cake, Raspberry Ganache, Choux Crown", "كيك موس الشوكولاتة، غاناش التوت، تاج الشو"),
                images: [{ src: chocolateMousse, isPrimary: true }],
                quantityOptions: [
                    { quantity: t("2 layer 8 inch — serves 10–12", "طبقتان، 8 إنش — يكفي 10 إلى 12 شخصًا"), price: "70 JOD" },
                ],
                ingredients: t("Flour, sugar, butter, cream, eggs, chocolate, raspberries", "طحين، سكر، زبدة، كريمة، بيض، شوكولاتة، توت"),
                allergens: t("Gluten, dairy, eggs", "غلوتين، ألبان، بيض"),
                seasonal: false,
                weight: t("2 layer 8 inch — serves 10–12", "طبقتان، 8 إنش — يكفي 10 إلى 12 شخصًا"),
                variations: [],
            },
        ],
    },

];
