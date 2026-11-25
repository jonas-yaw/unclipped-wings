<?php

namespace Database\Seeders;

use App\Models\Story;
use Illuminate\Database\Seeder;

class StorySeeder extends Seeder
{
    public function run(): void
    {
        $stories = [
            [
                'title' => 'A story of vulnerability, resilience and the need for support',
                'tint' => 'blush',
                'excerpt' => 'As a mother of two, she has faced significant difficulties navigating parenthood without a stable partner or consistent support system.',
                'body' => <<<'TXT'
                    Her journey has been shaped by difficult circumstances from an early age. Following a serious illness during childhood, she experienced ongoing challenges that affected different aspects of her life.

                    As a mother of two, she has faced significant difficulties navigating parenthood without a stable partner or consistent support system. Her vulnerability has also exposed her to exploitation by men who have taken advantage of her circumstances.

                    Her experience highlights the challenges faced by individuals living with mental health difficulties, particularly those who lack adequate protection, family support and access to essential resources.

                    At Unclipped Wings, we believe that individuals in vulnerable circumstances deserve compassion, dignity, protection and meaningful support, not judgement or exploitation.

                    Her story reminds us why accessible support, community awareness and advocacy matter.
                    TXT,
            ],
            [
                'title' => 'A story of loss, loneliness and the need for compassion',
                'tint' => 'sage',
                'excerpt' => 'At 65, she has endured significant loss, including the death of her husband twenty years ago, alongside ongoing trauma, stress and loneliness.',
                'body' => <<<'TXT'
                    At 65, she has endured significant loss, including the death of her husband twenty years ago. She has also faced the emotional challenges of childlessness, which she associates with hormonal health issues, alongside ongoing trauma, stress and loneliness.

                    Her story reminds us of the importance of compassion, understanding and support for individuals navigating loss and isolation.

                    At Unclipped Wings, we believe no one should have to face life’s challenges alone. Everyone deserves dignity, care and a sense of belonging.
                    TXT,
            ],
            [
                'title' => 'A story of loss, stigma and the need for compassion',
                'tint' => 'sand',
                'excerpt' => 'She is a mother of four who has endured unimaginable loss, facing deep emotional trauma, social stigma and the lack of a safe place to call home.',
                'body' => <<<'TXT'
                    She is a mother of four who has endured unimaginable loss, having lost all her children and almost all her grandchildren. The death of her son and his wife while she was pregnant with her second son added to her grief.

                    These painful experiences have left her facing deep emotional trauma, social stigma and significant physical challenges, including paralysis. She has also been labelled a witch and currently lacks a safe and stable place to call home.

                    Her story highlights the devastating effects of grief, discrimination and social isolation. At Unclipped Wings, we believe everyone deserves dignity, protection, compassionate care and a safe place to call home, regardless of their circumstances.
                    TXT,
            ],
            [
                'title' => 'The need for care, dignity and belonging',
                'tint' => 'blue',
                'excerpt' => 'She is a mother of three who has experienced profound family loss and hardship, and now depends on others for daily care.',
                'body' => <<<'TXT'
                    She is a mother of three who has experienced profound family loss and hardship. Her eldest son left for Southern Ghana over 30 years ago and never returned. Her second-born child also died prematurely, leaving her with deep grief and emotional distress.

                    Over the years, these painful experiences have contributed to significant trauma and hardship. Today, she is completely paralysed and unable to walk, leaving her dependent on others for daily care. She also faces social stigma and challenges finding a safe and stable place to live.

                    Her circumstances remind us of the importance of compassion, practical assistance and community support. At Unclipped Wings, we believe every individual deserves dignity, proper care, safety and a place where they feel valued and included.
                    TXT,
            ],
        ];

        $publishedAt = now();

        foreach ($stories as $i => $story) {
            Story::create([
                ...$story,
                'is_published' => true,
                'published_at' => $publishedAt,
                'sort_order' => $i + 1,
            ]);
        }
    }
}
