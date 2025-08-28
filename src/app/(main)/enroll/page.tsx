import Link from "next/link";
import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Image from "next/image";

const tiers = [
  {
    name: "Seeker",
    price: "25,000",
    description: "For the curious mind ready to start their journey.",
    features: [
      "Access to one course per month",
      "Community forum access",
      "Monthly wisdom newsletter",
    ],
    isPopular: false,
  },
  {
    name: "Enlightened",
    price: "75,000",
    description: "For the dedicated student seeking deeper knowledge.",
    features: [
      "Unlimited access to all courses",
      "Priority support",
      "Exclusive webinars with GehGeh",
      "Downloadable course materials",
    ],
    isPopular: true,
  },
  {
    name: "Master",
    price: "150,000",
    description: "For the master ready to shape their destiny.",
    features: [
      "All 'Enlightened' benefits",
      "One-on-one coaching session",
      "Early access to new courses",
      "Mastermind group access",
    ],
    isPopular: false,
  },
];

const paymentMethods = [
    { name: "Paystack", logoUrl: "https://placehold.co/100x40.png", hint: "paystack logo" },
    { name: "Opay", logoUrl: "https://placehold.co/100x40.png", hint: "opay logo" },
    { name: "Palmpay", logoUrl: "https://placehold.co/100x40.png", hint: "palmpay logo" },
]

export default function EnrollPage() {
  return (
    <div className="container py-12 md:py-16 animate-fade-in">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Enrollment Tiers</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Choose the plan that's right for you and start your transformation today.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
        {tiers.map((tier) => (
          <Card key={tier.name} className={`flex flex-col ${tier.isPopular ? "border-primary shadow-2xl" : "hover:shadow-xl transition-shadow"}`}>
            {tier.isPopular && (
              <div className="flex items-center justify-center gap-2 bg-primary py-2 text-sm font-semibold text-primary-foreground">
                <Star className="h-4 w-4 fill-current" /> Most Popular
              </div>
            )}
            <CardHeader className="text-center">
              <CardTitle className="font-headline text-2xl">{tier.name}</CardTitle>
              <CardDescription>{tier.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="mb-6 text-center">
                <span className="text-4xl font-bold">₦{tier.price}</span>
                <span className="text-muted-foreground">/semester</span>
              </div>
              <ul className="space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="mr-3 h-5 w-5 flex-shrink-0 text-green-500" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full" variant={tier.isPopular ? "default" : "outline"}>
                <Link href="#">Choose Plan</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="text-center mb-16">
          <h3 className="font-headline text-2xl font-bold tracking-tight text-foreground sm:text-3xl mb-4">We Accept</h3>
          <div className="flex justify-center items-center gap-8">
              {paymentMethods.map(method => (
                  <Image key={method.name} src={method.logoUrl} alt={`${method.name} logo`} width={100} height={40} data-ai-hint={method.hint} />
              ))}
          </div>
      </div>
      
      <div className="text-center mb-12">
        <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Plan Comparison</h2>
         <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Find the perfect fit for your learning goals.
        </p>
      </div>
      
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[300px]">Feature</TableHead>
              <TableHead className="text-center">Seeker</TableHead>
              <TableHead className="text-center">Enlightened</TableHead>
              <TableHead className="text-center">Master</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tiers[2].features.map((feature, index) => (
            <TableRow key={feature}>
              <TableCell className="font-medium">{feature}</TableCell>
              <TableCell className="text-center">{index < tiers[0].features.length ? <Check className="mx-auto h-5 w-5 text-green-500" /> : '—'}</TableCell>
              <TableCell className="text-center">{index < tiers[1].features.length ? <Check className="mx-auto h-5 w-5 text-green-500" /> : '—'}</TableCell>
              <TableCell className="text-center"><Check className="mx-auto h-5 w-5 text-green-500" /></TableCell>
            </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

    </div>
  );
}
