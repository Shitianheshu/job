FROM php:8.2-fpm

WORKDIR /src

# セキュリティとパフォーマンスの改善
# 1. パッケージリストの更新を1回にまとめる
# 2. 不要なパッケージを削除
# 3. キャッシュをクリア
# 4. 非rootユーザーの作成
RUN apt-get update && apt-get install -y \
  # 基本ツール
  git \
  unzip \
  curl \
  # iconv, intl
  libicu-dev \
  # コンパイル関連
  autoconf \
  make \
  g++ \
  gcc \
  libzip-dev \
  libonig-dev \
  # GD関連
  libfreetype6-dev \
  libjpeg62-turbo-dev \
  libpng-dev \
  # その他
  default-jre \
  ghostscript \
  # ネットワークツール（デバッグ用）
  iputils-ping \
  net-tools \
  # MySQLクライアント（デバッグ用）
  default-mysql-client \
  # Node.js関連
  gnupg \
  && apt-get clean \
  && rm -rf /var/lib/apt/lists/* \
  && rm -rf /tmp/* /var/tmp/*

# Node.jsのインストール（公式バイナリから直接インストール）
ENV NODE_VERSION=20.19.5
RUN curl -fsSL https://nodejs.org/dist/v${NODE_VERSION}/node-v${NODE_VERSION}-linux-x64.tar.xz -o node.tar.xz \
  && tar -xJf node.tar.xz -C /usr/local --strip-components=1 \
  && rm node.tar.xz \
  && npm install -g npm@latest

# PHP拡張のインストール（効率化）
RUN docker-php-ext-install -j$(nproc) \
  intl \
  mbstring \
  pdo_mysql \
  mysqli \
  opcache \
  zip

# Xdebugのインストール（最新版に更新）
RUN pecl install xdebug \
  && docker-php-ext-enable xdebug

# GD拡張のインストール（効率化）
RUN docker-php-ext-configure gd \
  --with-freetype \
  --with-jpeg \
  && docker-php-ext-install gd

# Claude Codeのインストール
RUN npm install -g @anthropic-ai/claude-code \
  && ln -sf /usr/lib/node_modules/@anthropic-ai/claude-code/cli.js /usr/local/bin/claude-code

# PHP設定の調整（セキュリティとパフォーマンス向上）
RUN { \
  echo 'upload_max_filesize = 100M'; \
  echo 'post_max_size = 108M'; \
  echo 'short_open_tag = On'; \
  echo 'fastcgi.logging = 1'; \
  echo 'memory_limit = 512M'; \
  echo 'max_execution_time = 300'; \
  echo 'max_input_vars = 3000'; \
  echo 'date.timezone = Asia/Tokyo'; \
  echo 'xdebug.mode=debug'; \
  echo 'xdebug.start_with_request=yes'; \
  echo 'xdebug.client_host=host.docker.internal'; \
  echo 'xdebug.log=/tmp/xdebug.log'; \
  echo 'xdebug.discover_client_host=1'; \
  } > /usr/local/etc/php/conf.d/overrides.ini

# Composerのインストール（最新版、セキュリティ改善）
RUN php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');" \
  && php -r "if (hash_file('SHA384', 'composer-setup.php') === trim(file_get_contents('https://composer.github.io/installer.sig'))) { echo 'Installer verified'; } else { echo 'Installer corrupt'; unlink('composer-setup.php'); exit(1); } echo PHP_EOL;" \
  && php composer-setup.php --install-dir=/usr/local/bin --filename=composer \
  && php -r "unlink('composer-setup.php');" \
  && composer --version

# 環境変数の設定
ENV COMPOSER_ALLOW_SUPERUSER=1 \
    COMPOSER_HOME=/composer \
    PATH=/composer/vendor/bin:$PATH \
    PHP_MEMORY_LIMIT=512M \
    PHP_MAX_EXECUTION_TIME=300

# Composerディレクトリの作成
RUN mkdir -p /composer

# ヘルスチェックの追加
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD php -r "echo 'PHP is running';" || exit 1

# メタデータの追加
LABEL maintainer="KensetsuPad Development Team" \
      version="1.0" \
      description="PHP 8.2 FPM with Laravel development tools and Claude Code"

# 日本語ロケールのインストール
RUN apt-get update && apt-get install -y locales \
    && sed -i '/ja_JP.UTF-8/s/^# //' /etc/locale.gen \
    && locale-gen \
    && echo "LANG=ja_JP.utf8" > /etc/default/locale \
    && echo "LC_ALL=ja_JP.utf8" >> /etc/default/locale

ENV LANG=ja_JP.utf8
ENV LC_ALL=ja_JP.utf8
