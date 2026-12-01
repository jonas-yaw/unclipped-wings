<?php

/*
|--------------------------------------------------------------------------
| Static site copy
|--------------------------------------------------------------------------
|
| Approved copy from content/site-content.md. Words wrapped in *asterisks*
| are the italic green accent words in headings.
|
| Contact details (phone, email, address, emergency number, social links)
| live in the settings table so the client can edit them in the admin.
|
*/

return [

    'name' => 'Unclipped Wings',
    'tagline' => 'Rooted in strength. Rising in grace.',

    'nav' => [
        ['label' => 'Home', 'href' => '/', 'route' => 'home'],
        ['label' => 'About', 'href' => '/about', 'route' => 'about'],
        ['label' => 'Our Focus', 'href' => '/our-focus', 'route' => 'focus'],
        ['label' => 'Programmes', 'href' => '/programmes', 'route' => 'programmes'],
        ['label' => 'Stories', 'href' => '/stories', 'route' => 'stories'],
    ],

    'nav_cta' => ['label' => 'Contact us', 'href' => '/contact'],

    'cta_band' => [
        'heading' => 'Together, we can help everyone find their wings again.',
        'email_label' => 'Contact us:',
        'phone_label' => 'Call us anytime:',
    ],

    'footer' => [
        'description' => 'Creating safe, supportive spaces where individuals can overcome challenges, find their voices and thrive through education, mentorship and community support.',
        'contact_heading' => 'Contact',
        'explore_heading' => 'Explore',
        'explore' => [
            ['label' => 'About us', 'href' => '/about'],
            ['label' => 'Our focus', 'href' => '/our-focus'],
            ['label' => 'Programmes', 'href' => '/programmes'],
            ['label' => 'Stories', 'href' => '/stories'],
        ],
        // See docs/OPEN-QUESTIONS.md #1.
        'focus_heading' => 'Focus',
        'focus' => [
            ['label' => 'Mothers', 'href' => '/our-focus'],
            ['label' => 'Partners', 'href' => '/our-focus'],
            ['label' => 'Families', 'href' => '/our-focus'],
            ['label' => 'Community', 'href' => '/programmes'],
        ],
        'copyright' => '© :year Unclipped Wings. All rights reserved.',
    ],

    'home' => [
        'hero' => [
            'heading' => 'Every *individual* deserves to be heard.',
            'text' => 'We support individuals navigating postpartum transitions, emotional challenges, family difficulties and isolation.',
            'primary' => ['label' => 'Talk to us', 'href' => '/contact'],
            'secondary' => ['label' => 'About us', 'href' => '/about'],
        ],
        'focus' => [
            'heading' => 'Our focus',
        ],
        'mission' => [
            'heading' => 'Everyone deserves compassion, dignity and support.',
            'text' => 'Our mission is to create safe, supportive spaces where individuals can overcome challenges, find their voices and thrive through education, mentorship and community support.',
            'button' => ['label' => 'About us', 'href' => '/about'],
        ],
        'stories' => [
            'heading' => 'Our stories',
            'view_all' => 'View all',
            'read_more' => 'Read her story',
        ],
    ],

    'focus_cards' => [
        ['title' => 'Mothers', 'href' => '/our-focus', 'tint' => 'blush', 'image' => '/images/focus-mothers.jpg', 'position' => '50% 30%', 'icon' => 'heart'],
        ['title' => 'Partners', 'href' => '/our-focus', 'tint' => 'blue-tint', 'image' => '/images/focus-partners.jpg', 'position' => '50% 22%', 'icon' => 'people'],
        ['title' => 'Families', 'href' => '/our-focus', 'tint' => 'sage-pale', 'image' => '/images/focus-families.jpg', 'position' => '50% 42%', 'icon' => 'home'],
        ['title' => 'Community', 'href' => '/programmes', 'tint' => 'sand', 'image' => '/images/focus-community.jpg', 'position' => '45% 70%', 'icon' => 'leaf'],
    ],

    'about' => [
        'title' => 'About *Unclipped Wings*',
        'intro' => 'An inclusive advocacy and community support initiative founded on the belief that everyone deserves compassion, understanding, dignity and access to meaningful support.',
        'who_we_are' => 'We recognise that strong, supportive communities are built when individuals feel valued, heard and empowered. Yet, many people face circumstances that leave them feeling overlooked, misunderstood or disconnected, often without the guidance, encouragement or support systems they need.',
        'pillars' => [
            ['title' => 'Our mission', 'text' => 'To create safe, supportive spaces where individuals can overcome challenges, find their voices and thrive through education, mentorship and community support.', 'theme' => 'light', 'image' => '/images/collage-selfie.jpg', 'position' => '50% 45%', 'alt' => 'Three friends smiling together outdoors'],
            ['title' => 'Our vision', 'text' => 'A society where every individual, regardless of gender, age or circumstance, has access to support, dignity, understanding and opportunities to thrive.', 'theme' => 'dark', 'image' => '/images/focus-families.jpg', 'position' => '50% 45%', 'alt' => 'A family sharing a group hug'],
            ['title' => 'Our approach', 'text' => 'Rooted in creating meaningful connections, encouraging open conversations, challenging stigma and promoting a greater understanding of the experiences people face throughout life.', 'theme' => 'light', 'image' => '/images/focus-community.jpg', 'position' => '45% 72%', 'alt' => 'A woman speaking to a seated community group under a tree'],
        ],
        'values_heading' => 'Our values',
        'values_text' => 'At Unclipped Wings, we are committed to fostering a culture of compassion, inclusion and collective responsibility. We believe in the power of human connection, the importance of raising awareness and the positive impact that education, mentorship and community engagement can have on individuals and society.',
        'values_button' => ['label' => 'Talk to us', 'href' => '/contact'],
        'portrait' => ['src' => '/images/collage-portrait-bw.jpg', 'alt' => 'A smiling woman in a headwrap'],
        'cta_tile' => [
            'heading' => 'You are not alone',
            'link' => ['label' => 'Reach out to us', 'href' => '/contact'],
        ],
        'closing' => [
            'quote' => 'We believe that everyone has the potential to grow, overcome challenges and rediscover their sense of purpose when given the right support and opportunities.',
            'text' => 'Through our commitment to advocacy, empowerment and community development, we strive to contribute to a society where no one feels forgotten, excluded or left behind.',
        ],
    ],

    'values' => [
        ['title' => 'Compassion', 'text' => 'Approaching every individual with empathy, kindness and understanding.', 'icon' => 'heart', 'tint' => 'blush', 'border' => 'blush', 'chip' => 'white'],
        ['title' => 'Dignity', 'text' => 'Respecting the worth, experiences and rights of every person.', 'icon' => 'shield', 'tint' => 'white', 'border' => 'sand', 'chip' => 'sage-light'],
        ['title' => 'Empowerment', 'text' => 'Encouraging individuals to recognise their strengths, build confidence and realise their potential.', 'icon' => 'leaf', 'tint' => 'sage-light', 'border' => 'sage-light', 'chip' => 'white'],
        ['title' => 'Inclusion', 'text' => 'Creating welcoming and supportive environments where everyone feels respected, accepted and valued.', 'icon' => 'people', 'tint' => 'blue-tint', 'border' => 'blue-tint', 'chip' => 'white'],
        ['title' => 'Advocacy', 'text' => 'Challenging stigma, raising awareness and promoting positive social change.', 'icon' => 'megaphone', 'tint' => 'white', 'border' => 'sand', 'chip' => 'blush'],
        ['title' => 'Community', 'text' => 'Building meaningful connections and encouraging collective responsibility, understanding and support.', 'icon' => 'home', 'tint' => 'sand', 'border' => 'sand', 'chip' => 'white'],
    ],

    'focus' => [
        'title' => 'Our focus',
        'intro' => 'A community initiative supporting individuals navigating postpartum transitions, emotional challenges, family difficulties, isolation and other significant life circumstances.',
        'lead' => 'We recognise that these experiences can affect anyone, regardless of gender, age or background. Through education, advocacy, mentorship and community-based support, we aim to create safe and compassionate spaces where individuals feel heard, understood, valued and empowered.',
        'band' => [
            'heading' => 'Where we focus',
            'text' => 'Our focus is on promoting mental and emotional wellbeing, strengthening families and support networks, addressing social isolation, and helping individuals rediscover their confidence, resilience and sense of purpose.',
        ],
        'image' => ['src' => '/images/focus-mothers.jpg', 'alt' => 'Three women of different generations smiling together'],
        'areas' => [
            ['title' => 'Mental and emotional wellbeing', 'tint' => 'blush', 'icon' => 'heart'],
            ['title' => 'Families and support networks', 'tint' => 'white', 'icon' => 'home'],
            ['title' => 'Addressing social isolation', 'tint' => 'blue-tint', 'icon' => 'people'],
            ['title' => 'Confidence, resilience and purpose', 'tint' => 'sand', 'icon' => 'leaf'],
        ],
        'closing' => [
            'statement' => 'We believe no one should have to navigate life’s most challenging moments alone.',
            'text' => 'At Unclipped Wings, we are committed to fostering connection, restoring hope and reminding every individual that support, dignity and compassion are deserved by all.',
        ],
        // :number is replaced with the emergency_number setting; hidden when that is empty.
        'emergency' => 'If you or someone you love is in immediate danger, call :number.',
    ],

    'programmes' => [
        'title' => 'Our programmes',
        'intro' => 'At Unclipped Wings, we are committed to providing meaningful support through initiatives that promote emotional wellbeing, personal growth and community connection.',
        'golden_wings' => [
            'title' => 'The Golden Wings Initiative',
            'paragraphs' => [
                'The Golden Wings Initiative is a programme within Unclipped Wings that supports older women experiencing isolation, loneliness, or abandonment.',
                'The initiative grew out of our efforts to identify individuals in the community who could benefit from support. During this process, we recognised an unmet need among older women, particularly those experiencing social isolation or living without nearby family support.',
                'In response, Golden Wings was created to provide companionship, encourage community connection, and offer compassionate support that helps older women feel seen, valued, respected, and part of a caring community.',
            ],
            'belief' => 'Our belief is simple: no one should feel forgotten, regardless of their age or circumstances.',
            'images' => [
                ['src' => '/images/golden-wings-clapping.jpg', 'position' => '50% 0%', 'alt' => 'An older woman smiling and clapping beside a bag of rice and a bottle of cooking oil'],
                ['src' => '/images/golden-wings-tree.jpg', 'position' => '62% 35%', 'alt' => 'An older woman in a headwrap and glasses resting under a tree beside a bag of rice and cooking oil'],
            ],
        ],
        'activities_heading' => 'Our activities',
        'closing' => 'We believe that every act of support, no matter how small, can make a meaningful difference.',
    ],

    'stories' => [
        'title' => 'Our stories',
        'privacy_note' => 'Shared with permission. Name withheld to protect privacy.',
        'share' => 'Share',
        'back' => 'All stories',
    ],

    // Error pages. The 500 text reuses the approved contact-form error message;
    // the 404 heading is a placeholder (see docs/OPEN-QUESTIONS.md #9).
    'errors' => [
        'not_found' => ['title' => 'Page not found'],
        'server' => [
            'title' => 'Something went wrong.',
            // :phone is replaced with the phone setting.
            'text' => 'Please try again, or call us on :phone.',
        ],
        'home' => ['label' => 'Home', 'href' => '/'],
    ],

    'contact' => [
        'title' => 'Contact us',
        'heading' => 'Need more information? Get in touch with us',
        'rows' => [
            'phone' => 'Phone number',
            'email' => 'Email',
            'address' => 'Address',
        ],
        'form' => [
            'heading' => 'Send a message',
            'first_name' => 'First name',
            'last_name' => 'Last name',
            'contact' => 'Email or phone number',
            'message' => 'Write your message',
            'button' => 'Send message',
            'success' => 'Thank you. Your message has been sent — we\'ll be in touch soon.',
            // :phone is replaced with the phone setting.
            'error' => 'Something went wrong. Please try again, or call us on :phone.',
        ],
    ],

];
