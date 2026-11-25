<?php

namespace App\Console\Commands;

use GdImage;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;
use RuntimeException;

/**
 * Builds responsive WebP copies of the seeded photos and logos, writes a
 * manifest the front end reads for srcset, and creates the share image.
 *
 * The output is committed, so this only needs running when an image in
 * public/images changes.
 */
class OptimiseImages extends Command
{
    protected $signature = 'images:optimise';

    protected $description = 'Generate responsive WebP images, the srcset manifest and the share image';

    private const WIDTHS = [240, 480, 640, 800, 1200];

    private const OUTPUT = 'images/optimised';

    private const MANIFEST = 'resources/js/lib/image-manifest.json';

    public function handle(): int
    {
        $sources = [
            ...File::glob(public_path('images/*.jpg')),
            public_path('images/brand/logo.png'),
            public_path('images/brand/logo-light.png'),
        ];

        File::ensureDirectoryExists(public_path(self::OUTPUT));
        File::cleanDirectory(public_path(self::OUTPUT));

        $manifest = [];

        foreach ($sources as $source) {
            $image = $this->load($source);
            $sourceWidth = imagesx($image);
            $widths = array_values(array_filter(self::WIDTHS, fn (int $w) => $w < $sourceWidth));
            $widths[] = min($sourceWidth, 1600);
            $name = pathinfo($source, PATHINFO_FILENAME);

            foreach (array_unique($widths) as $width) {
                $resized = imagescale($image, $width, -1, IMG_BICUBIC);
                imagealphablending($resized, false);
                imagesavealpha($resized, true);
                imagewebp($resized, public_path(self::OUTPUT."/{$name}-{$width}.webp"), 74);
            }

            $manifest['/'.str_replace(public_path().'/', '', $source)] = [
                'width' => $sourceWidth,
                'height' => imagesy($image),
                'widths' => array_values(array_unique($widths)),
            ];
            $this->line("{$name}: ".implode(', ', array_unique($widths)));
        }

        ksort($manifest);
        File::put(base_path(self::MANIFEST), json_encode($manifest, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES)."\n");

        $this->shareImage();
        $this->info('Done.');

        return self::SUCCESS;
    }

    /**
     * 1200×630 share image: the logo centred on ivory.
     */
    private function shareImage(): void
    {
        $canvas = imagecreatetruecolor(1200, 630);
        imagefill($canvas, 0, 0, imagecolorallocate($canvas, 0xFA, 0xF7, 0xF2));

        $logo = $this->load(public_path('images/brand/logo.png'));
        $width = 760;
        $logo = imagescale($logo, $width, -1, IMG_BICUBIC);
        $height = imagesy($logo);

        imagealphablending($canvas, true);
        imagecopy($canvas, $logo, (1200 - $width) / 2, (int) ((630 - $height) / 2), 0, 0, $width, $height);
        imagejpeg($canvas, public_path('images/og-default.jpg'), 88);

        $this->line('og-default.jpg: 1200×630');
    }

    private function load(string $path): GdImage
    {
        $image = match (strtolower(pathinfo($path, PATHINFO_EXTENSION))) {
            'png' => imagecreatefrompng($path),
            default => imagecreatefromjpeg($path),
        };

        if (! $image) {
            throw new RuntimeException("Could not read {$path}");
        }

        imagealphablending($image, false);
        imagesavealpha($image, true);

        return $image;
    }
}
