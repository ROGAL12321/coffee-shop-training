import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Home from "./index";
import type { Product } from "@/lib/types";
import { useCart } from "@/lib/cartClient";

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => <img {...props} alt={props.alt || ""} />,
}));

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

jest.mock("@/lib/cartClient", () => {
  const actual = jest.requireActual("@/lib/cartClient");
  return {
    ...actual,
    useCart: jest.fn(),
  };
});

const mockedUseCart = useCart as jest.MockedFunction<typeof useCart>;

const baseProduct: Product = {
  id: 1,
  name: "Espresso",
  description_html: "<p>Classic coffee</p>",
  price_cents: 1499,
  currency: "PLN",
  image_url: null,
  created_at: "2026-01-01T10:00:00.000Z",
};

function mockFetchJson(payload: unknown) {
  const fetchMock = global.fetch as unknown as jest.Mock;
  fetchMock.mockResolvedValue({
    ok: true,
    json: async () => payload,
  });
}

describe("Products screen (Home)", () => {
  const addMock = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn() as jest.Mock;
    mockedUseCart.mockReturnValue({
      cartId: "cart-1",
      items: [],
      add: addMock,
      setQty: jest.fn(),
      clear: jest.fn(),
      count: 2,
      refresh: jest.fn(),
    });
  });

  it("shows loading state before products are fetched", () => {
    (global.fetch as jest.Mock).mockReturnValue(new Promise(() => {}));

    render(<Home />);

    expect(screen.getByText("Ładowanie…")).toBeInTheDocument();
  });

  it("shows error message when products request fails", async () => {
    (global.fetch as jest.Mock).mockRejectedValue(new Error("network"));

    render(<Home />);

    expect(await screen.findByText("Nie udało się pobrać produktów")).toBeInTheDocument();
  });

  it("shows empty state when API returns no products", async () => {
    mockFetchJson({ products: [] });

    render(<Home />);

    expect(await screen.findByText("Brak produktów.")).toBeInTheDocument();
    expect(screen.getByText("0 produktów · 2 w koszyku")).toBeInTheDocument();
  });

  it("renders products and allows adding to cart", async () => {
    mockFetchJson({ products: [baseProduct] });

    render(<Home />);

    expect(await screen.findByText("Espresso")).toBeInTheDocument();
    expect(screen.getByText("1 produktów · 2 w koszyku")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Dodaj do koszyka" }));

    await waitFor(() => {
      expect(addMock).toHaveBeenCalledWith(1, 1);
    });
  });
});
