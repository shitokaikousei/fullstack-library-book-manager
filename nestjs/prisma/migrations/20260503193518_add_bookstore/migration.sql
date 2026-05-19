-- CreateTable
CREATE TABLE "Bookstore" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Bookstore_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_BookToBookstore" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_BookToBookstore_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "Bookstore_name_key" ON "Bookstore"("name");

-- CreateIndex
CREATE INDEX "_BookToBookstore_B_index" ON "_BookToBookstore"("B");

-- AddForeignKey
ALTER TABLE "_BookToBookstore" ADD CONSTRAINT "_BookToBookstore_A_fkey" FOREIGN KEY ("A") REFERENCES "Book"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_BookToBookstore" ADD CONSTRAINT "_BookToBookstore_B_fkey" FOREIGN KEY ("B") REFERENCES "Bookstore"("id") ON DELETE CASCADE ON UPDATE CASCADE;
