// components/site-footer.tsx

export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-384 px-5 pt-20 pb-22 lg:px-10">
      <div className="grid gap-10">
        <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <p className="text-muted-foreground text-sm leading-5">
              © {new Date().getFullYear()} eCitizen. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
