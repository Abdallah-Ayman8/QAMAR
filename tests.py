from playwright.sync_api import sync_playwright
results=[]
def check(name,cond,detail=""):
    results.append((name,bool(cond),detail)); print(("PASS" if cond else "FAIL"),name,detail)
with sync_playwright() as p:
    b=p.chromium.launch(args=["--no-sandbox"])
    pg=b.new_page(viewport={"width":1440,"height":900})
    pg.goto("http://localhost:3200/",wait_until="networkidle")
    body=pg.inner_text("body")
    # 1 content completeness
    need=["Coffee that earns","Ethiopia Guji","Colombia Huila","Brazil Cerrado","420","380","340","Tuesday is the only day","First crack","A recipe is a starting point","V60","Cold brew","A bag every other week","The bar is on Road 9","12 Road 9, Maadi","Opening".upper(),"Roasted in Cairo since 2021","Prices in EGP"]
    missing=[n for n in need if n.lower() not in body.lower()]
    check("1 Content: every section/copy/price present",not missing,f"missing={missing}")
    # 2 interactions: bag + subscribe + freq
    pg.get_by_role("button",name="Add to bag").first.click()
    pg.get_by_role("button",name="Add to bag").nth(1).click()
    check("2 Bag: add 2 beans, total 800 EGP","800 EGP" in pg.inner_text("body") and "2 ITEMS" in pg.inner_text("body").upper())
    pg.get_by_role("button",name="EVERY 4 WEEKS").click()
    pg.get_by_placeholder("you@example.com").fill("test@example.com")
    pg.get_by_role("button",name="Start the subscription").click()
    check("2b Subscribe form submits with confirmation","You're in" in pg.inner_text("body"))
    # 3 dark toggle
    before=pg.evaluate("getComputedStyle(document.body).backgroundColor")
    pg.get_by_role("button",name="Toggle dark mode").click(); pg.wait_for_timeout(400)
    after=pg.evaluate("getComputedStyle(document.body).backgroundColor")
    check("3 Dark mode toggle changes theme",before!=after,f"{before} -> {after}")
    pg.get_by_role("button",name="Toggle dark mode").click()
    # 4 navigation anchors
    for label,anchor in [("Beans","#beans"),("Roasting","#roast"),("Brew","#brew"),("Visit","#visit")]:
        pg.locator("header").get_by_role("link",name=label,exact=True).click(); pg.wait_for_timeout(700)
        check(f"4 Nav {label} -> {anchor}",anchor in pg.url,pg.url)
    # 5 responsive mobile + no horizontal overflow
    pg2=b.new_page(viewport={"width":390,"height":844})
    pg2.goto("http://localhost:3200/",wait_until="networkidle")
    overflow=pg2.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    h1=pg2.locator("h1").bounding_box()
    check("5 Mobile 390px: no horizontal overflow, hero fits",overflow<=1 and h1["width"]<=390,f"overflow={overflow}px h1w={h1['width']}")
    pg2.screenshot(path="test-mobile.png"); pg.screenshot(path="test-desktop.png")
    b.close()
print(f"\n{sum(1 for _,ok,_ in results if ok)}/{len(results)} checks passed")
