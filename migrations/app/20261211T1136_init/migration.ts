#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/57d8ffd600f9f7def8b89f1aa89abffac9abc4ffa0fd9c34862a16cf4cc1f00b/contract';
import endContract from '../../snapshots/57d8ffd600f9f7def8b89f1aa89abffac9abc4ffa0fd9c34862a16cf4cc1f00b/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'demo',
        columns: [col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } })],
        constraints: [primaryKey(['id'])],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
