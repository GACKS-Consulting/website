"use client";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Clock3,
  MousePointer2,
  Users,
} from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { country, duration, type Report, type Row } from "@/lib/analytics";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export function NoActivity({
  title = "No activity yet",
  description = "New website interactions will appear here.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Activity />
        </EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}
export function ReportSkeleton() {
  return (
    <div className="space-y-6" role="status" aria-label="Loading analytics">
      <span className="sr-only">Loading website activity…</span>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-4 w-28" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-9 w-20" />
              <Skeleton className="h-3 w-40" />
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <Skeleton className="h-5 w-48" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-60 w-full" />
        </CardContent>
      </Card>
    </div>
  );
}
function RankingCard({
  title,
  description,
  rows,
  metric = "visitors",
  locations = false,
}: {
  title: string;
  description: string;
  rows: Row[];
  metric?: string;
  locations?: boolean;
}) {
  const maximum = Math.max(...rows.map((row) => Number(row[metric])), 1);
  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle role="heading" aria-level={2}>
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {rows.length ? (
          <div className="space-y-5">
            {rows.slice(0, 8).map((row, i) => (
              <div className="space-y-2" key={`${row.label}-${row.path}-${i}`}>
                <div className="flex items-start justify-between gap-4 text-sm">
                  <span className="min-w-0 break-words">
                    {locations ? country(row.label) : row.label || "Unlabelled"}
                  </span>
                  <Badge variant="secondary" className="tabular-nums">
                    {Number(row[metric]).toLocaleString()}
                  </Badge>
                </div>
                {row.path && (
                  <p className="break-all text-xs text-muted-foreground">
                    {row.path}
                  </p>
                )}
                <Progress
                  aria-label={`${row.label}: ${row[metric]} ${metric}`}
                  value={(Number(row[metric]) / maximum) * 100}
                  className="h-1.5"
                />
              </div>
            ))}
          </div>
        ) : (
          <NoActivity />
        )}
      </CardContent>
    </Card>
  );
}
const chartConfig = {
  visitors: { label: "Unique visitors", color: "var(--chart-2)" },
} satisfies ChartConfig;
export function AnalyticsReport({
  data,
  tab,
  search,
  onSearch,
  onVisitor,
}: {
  data: Report;
  tab: string;
  search: string;
  onSearch: (value: string) => void;
  onVisitor: (id: string) => void;
}) {
  const totals = data.totals[0] || {};
  const stats = [
    {
      label: "Unique visitors",
      value: Number(totals.visitors || 0).toLocaleString(),
      icon: Users,
      hint: "Anonymous browser identities",
    },
    {
      label: "Page views",
      value: Number(totals.page_views || 0).toLocaleString(),
      icon: BarChart3,
      hint: "Across all tracked pages",
    },
    {
      label: "Avg. active time",
      value: duration(
        Number(totals.seconds || 0) / Math.max(Number(totals.sessions || 0), 1),
      ),
      icon: Clock3,
      hint: "Per session · visible tab time",
    },
    {
      label: "Button & link clicks",
      value: Number(totals.clicks || 0).toLocaleString(),
      icon: MousePointer2,
      hint: "Intent, measured in actions",
    },
  ];
  const visitors = data.visitors.filter((row) =>
    `${row.id} ${country(row.country)} ${row.country} ${row.source}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, hint }) => (
          <Card key={label}>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
              <CardDescription>{label}</CardDescription>
              <Icon className="size-4 shrink-0 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold tracking-tight tabular-nums">
                {value}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">{hint}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      {tab === "Overview" && (
        <>
          <Card>
            <CardHeader>
              <CardTitle role="heading" aria-level={2}>
                Audience over time
              </CardTitle>
              <CardDescription>Daily unique visitors · UTC</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={chartConfig}
                className="h-64 w-full"
                aria-label="Daily unique visitors"
              >
                <BarChart
                  accessibilityLayer
                  data={data.series.map((row) => ({
                    date: String(row.date),
                    visitors: Number(row.visitors),
                  }))}
                  margin={{ left: -24, right: 8 }}
                >
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="date"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={10}
                    minTickGap={35}
                    tickFormatter={(value) => String(value).slice(5)}
                  />
                  <YAxis
                    allowDecimals={false}
                    tickLine={false}
                    axisLine={false}
                  />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent />}
                  />
                  <Bar
                    dataKey="visitors"
                    fill="var(--color-visitors)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ChartContainer>
              {!Number(totals.visitors) && (
                <p className="mt-4 text-center text-sm text-muted-foreground">
                  Waiting for your first visitors
                </p>
              )}
            </CardContent>
          </Card>
          <div className="grid gap-6 lg:grid-cols-2">
            <RankingCard
              title="Top pages"
              description="Where your audience spends their time"
              rows={data.pages}
              metric="views"
            />
            <RankingCard
              title="Traffic sources"
              description="How visitors find you"
              rows={data.sources}
            />
            <RankingCard
              title="Around the world"
              description="Where your visitors are browsing from"
              rows={data.countries}
              locations
            />
            <RankingCard
              title="Devices"
              description="How people experience your website"
              rows={data.devices}
            />
          </div>
        </>
      )}
      {tab === "Pages & sections" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <RankingCard
            title="Top pages"
            description="Page views by URL"
            rows={data.pages}
            metric="views"
          />
          <RankingCard
            title="Sections viewed"
            description="Visible for at least one second"
            rows={data.sections}
            metric="views"
          />
        </div>
      )}
      {tab === "Interactions" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <RankingCard
            title="Buttons & links"
            description="Most-clicked actions on your website"
            rows={data.clicks}
            metric="views"
          />
          <RankingCard
            title="Sections viewed"
            description="Content that caught their attention"
            rows={data.sections}
            metric="views"
          />
        </div>
      )}
      {tab === "Visitors" && (
        <Card className="min-w-0">
          <CardHeader className="gap-4">
            <div className="space-y-1.5">
              <CardTitle role="heading" aria-level={2}>
                Your visitors
              </CardTitle>
              <CardDescription>
                Latest 100 visitors in this period · select one to explore their
                journey
              </CardDescription>
            </div>
            <Input
              className="max-w-sm"
              aria-label="Search visitors"
              placeholder="Search ID, country or source…"
              value={search}
              onChange={(e) => onSearch(e.target.value)}
            />
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  {[
                    "Visitor",
                    "Location",
                    "Source",
                    "Device",
                    "Views",
                    "Active time",
                    "Last seen",
                  ].map((label) => (
                    <TableHead className="whitespace-nowrap" key={label}>
                      {label}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {visitors.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>
                      <Button
                        variant="link"
                        size="sm"
                        className="px-0"
                        onClick={() => onVisitor(String(row.id))}
                      >
                        {String(row.id).slice(0, 8)}
                        <ArrowUpRight />
                      </Button>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      {country(row.country)}
                    </TableCell>
                    <TableCell>{row.source || "Direct"}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{row.device}</Badge>
                    </TableCell>
                    <TableCell>{row.page_views}</TableCell>
                    <TableCell className="whitespace-nowrap">
                      {duration(Number(row.seconds))}
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      {new Date(row.last_seen).toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
                {!visitors.length && (
                  <TableRow>
                    <TableCell colSpan={7}>
                      <NoActivity
                        title={
                          search
                            ? "No matching visitors"
                            : "No visitors in this period"
                        }
                        description={
                          search
                            ? "Try another ID, country or source."
                            : "New visitors will appear here."
                        }
                      />
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
