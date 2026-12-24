/** Says in words how the winning and losing trades compare. All figures in percent, the loss below zero. */
export function tradeSummary(profitableShare: number, averageProfit: number, averageLoss: number): string {
  const wins = Math.sign(profitableShare - 50)
  const size = Math.sign(averageProfit + averageLoss)
  const first = ['More trades lost than won', 'As many trades won as lost', 'More trades won than lost'][wins + 1]
  const second = [
    'the average loss was larger than the average profit',
    'the average profit and loss were the same size',
    'the average profit was larger than the average loss',
  ][size + 1]
  return `${first}, ${wins * size < 0 ? 'but' : 'and'} ${second}.`
}
