FROM node:20-alpine

WORKDIR /app

# セキュリティとパフォーマンスの改善
RUN apk add --no-cache \
  git \
  curl \
  && rm -rf /var/cache/apk/*

# グローバルパッケージのインストール
RUN npm install -g npm@latest

# 環境変数の設定
ENV NODE_ENV=development \
    NEXT_TELEMETRY_DISABLED=1

# ヘルスチェック
HEALTHCHECK --interval=30s --timeout=3s --start-period=60s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})" || exit 1

# メタデータ
LABEL maintainer="KensetsuPad Development Team" \
      version="1.0" \
      description="Next.js development environment"

# Entrypointスクリプトをコピーして実行権限を付与
COPY .devcontainer/frontend/docker-entrypoint.sh /usr/local/bin/
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

# Entrypointを設定
ENTRYPOINT ["docker-entrypoint.sh"]
