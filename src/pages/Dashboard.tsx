import { useBotStatus, usePositions } from '../hooks/useApi';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { BalanceCard } from '../components/trading/BalanceCard';
import { formatCurrency, formatPercent, getPnlColor, cn } from '../lib/utils';
import { TrendingUp, DollarSign, Wallet, Zap, Activity, ArrowUpRight, ArrowDownRight, Clock } from 'lucide-react';

export function Dashboard() {
  const { data: botStatus, isLoading: statusLoading } = useBotStatus();
  const { data: positionsData } = usePositions();

  const balances = botStatus?.balances || [];
  const positions = positionsData?.positions || [];
  const totalValue = balances.reduce((sum, b) => sum + (b.usdValue || 0), 0);
  const totalPnl = positions.reduce((sum, p) => sum + p.pnl, 0);
  const totalPnlPercent = positions.length > 0
    ? positions.reduce((sum, p) => sum + p.pnlPercent, 0) / positions.length
    : 0;
  const nonZeroBalances = balances.filter((b) => b.total > 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Real-time overview of your trading operation</p>
        </div>
        <Badge variant={botStatus?.status === 'running' ? 'success' : 'destructive'} className="gap-1 text-sm px-3 py-1">
          <TrendingUp className="h-4 w-4" />
          {botStatus?.status === 'running' ? 'Running' : 'Offline'}
        </Badge>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Portfolio</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalValue)}</div>
            <p className="text-xs text-muted-foreground">{nonZeroBalances.length} assets active</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unrealized P&L</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={cn('text-2xl font-bold', getPnlColor(totalPnl))}>
              {formatCurrency(totalPnl)}
            </div>
            <p className={cn('text-xs', getPnlColor(totalPnl))}>
              {formatPercent(totalPnlPercent)} avg return
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Positions</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{positions.length}</div>
            <p className="text-xs text-muted-foreground">Active grid orders</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Exchange</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold capitalize">{botStatus?.exchange || 'Unknown'}</div>
            <p className="text-xs text-muted-foreground">
              {botStatus?.coinbaseConfigured ? 'Coinbase: Connected' : 'Coinbase: Not Configured'}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Wallet className="h-5 w-5" />
              Top Balances
            </CardTitle>
          </CardHeader>
          <CardContent>
            {statusLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-16 bg-muted rounded animate-pulse" />
                ))}
              </div>
            ) : nonZeroBalances.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {nonZeroBalances.slice(0, 6).map((b) => (
                  <BalanceCard key={b.asset} {...b} />
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-muted-foreground">
                <Wallet className="mx-auto h-8 w-8 mb-2 opacity-50" />
                <p>No balances to display</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Activity className="h-5 w-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            {positions.length > 0 ? (
              <div className="space-y-3">
                {positions.slice(0, 5).map((p) => (
                  <div key={`${p.symbol}-${p.side}`} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      <div className={cn('p-2 rounded-full', p.pnl >= 0 ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30')}>
                        {p.pnl >= 0 ? <ArrowUpRight className="h-4 w-4 text-green-600" /> : <ArrowDownRight className="h-4 w-4 text-red-600" />}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{p.symbol}</p>
                        <p className="text-xs text-muted-foreground capitalize">{p.side} &middot; {p.amount}</p>
                      </div>
                    </div>
                    <span className={cn('font-mono text-sm font-medium', getPnlColor(p.pnl))}>
                      {formatCurrency(p.pnl)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-muted-foreground">
                <Clock className="mx-auto h-8 w-8 mb-2 opacity-50" />
                <p>No recent activity</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
