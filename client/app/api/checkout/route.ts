import { NextResponse } from "next/server";

const PRODUCT_MAP: Record<string, string> = {
  visibility: "pdt_0NtqnuTcYqSIkr57a7i0x",
  featured: "pdt_0Ntqo1C22MsgGpf8hzY6C",
  premium: "pdt_0Ntqo5gOkPXpTS1RbSAHJ",
  homepage: "pdt_0NtqoBMd9N5nuK96ItT5f",
};

export async function POST(req: Request) {
  try {
    const { userId, listingId, type } = await req.json();

    const apiKey = process.env.DODO_PAYMENTS_API_KEY;
    const appUrl = process.env.NEXT_PUBLIC_WEBSITE_URl;
    const productId = PRODUCT_MAP[type];

    if (!apiKey || !appUrl || !productId || !userId || !listingId) {
      return NextResponse.json({ error: "Error" }, { status: 400 });
    }

    const response = await fetch("https://test.dodopayments.com/checkouts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        product_cart: [{ product_id: productId, quantity: 1 }],
        return_url: `${appUrl}/promotion/success`,
        metadata: {
          userId,
          listingId,
          promotionType: type,
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || "Payment has error" },
        { status: response.status },
      );
    }

    return NextResponse.json({ checkoutUrl: data.checkout_url });
  } catch (error) {
    console.error("Checkout error:", error);

    return NextResponse.json({ error: "Connect error" }, { status: 500 });
  }
}
