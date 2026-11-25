<?php

namespace App\Support;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;

class Reorder
{
    /**
     * Move a model one place up or down in its table's sort_order, then
     * renumber every row 1..n so the order stays clean.
     */
    public static function move(Model $item, string $direction): void
    {
        $ids = $item->newQuery()->pluck($item->getKeyName())->all();
        $index = array_search($item->getKey(), $ids, true);
        $target = $direction === 'up' ? $index - 1 : $index + 1;

        if ($index === false || ! isset($ids[$target])) {
            return;
        }

        [$ids[$index], $ids[$target]] = [$ids[$target], $ids[$index]];

        DB::transaction(function () use ($item, $ids) {
            foreach ($ids as $position => $id) {
                $item->newQuery()->whereKey($id)->update(['sort_order' => $position + 1]);
            }
        });
    }

    /**
     * Make room at the top of the list and return the sort_order for a new row.
     */
    public static function first(string $modelClass): int
    {
        $modelClass::query()->increment('sort_order');

        return 1;
    }
}
