// The tax table is not copied into this repository. It is installed.
import { taxCents, taxRateBps } from '@lemonheadhs-rehearsal/shared-tax-table';

console.log(`US-CA tax rate: ${taxRateBps('US-CA')} bps`);
console.log(`Tax on 1000 cents: ${taxCents(1000, 'US-CA')} cents`);
