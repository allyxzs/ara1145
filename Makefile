.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1145 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1145 demo
grafico:
	./bin/ara1145 grafico > assets/grafico.svg
serve:
	./bin/ara1145 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1145 grafico > /tmp/ara1145-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1145-grafico-check.svg
	./bin/ara1145 demo > /dev/null
	./bin/ara1145 analyze exemplo/rotina.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
