from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=["--no-sandbox"])
    for w in [1440,1024,768,430,390,320]:
        for dark in [False,True]:
            pg=b.new_page(viewport={"width":w,"height":900})
            pg.goto("http://localhost:3200/",wait_until="networkidle")
            if dark: pg.get_by_role("button",name="Toggle dark mode").click(); pg.wait_for_timeout(300)
            ov=pg.evaluate("document.documentElement.scrollWidth-innerWidth")
            heads=[pg.locator("th").nth(i).bounding_box() for i in range(4)]
            fit=all(h and h['x']+h['width']<=w+1 for h in heads)
            cdn=pg.evaluate("performance.getEntriesByType('resource').filter(r=>!r.name.includes('localhost')).map(r=>r.name)")
            print(w,"dark" if dark else "light","overflow",ov,"tablefits",fit,"external",cdn)
            pg.close()
    b.close()
