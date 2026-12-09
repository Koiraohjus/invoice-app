import { createQuoteItemAction } from "@/actions/quoteItem.actions";
import { getQuoteById } from "@/services/quote.service";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function NewQuoteItemPage(
  { params }: Props
) {
  const { id } = await params;
  //Get quete to add ne item on
  const quote = await getQuoteById(
    Number(id)
  );

  if (!quote) {
    return <h1>Quote not found</h1>;
  }

  const quoteId = quote.id;
  //Function to call from form
  async function createItemAction(
    formData: FormData
  ) {
    //Use server when calling server side function
    "use server"
    //Service action to create new quote item
    await createQuoteItemAction(
      quoteId,
      formData
    );
  }

  return (
    <main>
      <h1>Add Item</h1>

      <p>
        Quote: {quote.title}s
      </p>
      {/*Call on submit*/}
      <form action={createItemAction}>
        <div>
          <label>Description</label>
          <input
            name="description"
            required
          />
        </div>

        <div>
          <label>Quantity</label>
          <input
            type="number"
            name="quantity"
            required
          />
        </div>

        <div>
          <label>Unit Price</label>
          <input
            type="number"
            name="unitPrice"
            required
          />
        </div>

        <button type="submit">
          Save
        </button>
      </form>
    </main>
  );
}