"""Po zmianie questions.json: python3 gen.py  -> odświeża utworz_ankiete.gs i index.html"""
import json,subprocess,sys,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
q=json.load(open("questions.json",encoding="utf-8"))
subprocess.run([sys.executable,"gen_gs.py"],check=True)
s=open("panel_src.html",encoding="utf-8").read().replace("%JSON%",json.dumps(q,ensure_ascii=False))
open("index.html","w",encoding="utf-8").write(s)
print("OK")
