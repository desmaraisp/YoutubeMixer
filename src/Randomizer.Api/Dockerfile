FROM mcr.microsoft.com/dotnet/aspnet:10.0-noble-chiseled AS base
WORKDIR /app
EXPOSE 5296

ENV ASPNETCORE_URLS=http://+:5296

USER app

FROM node:26-alpine AS nodebuild

# Set working directory
WORKDIR /app

# Copy package files
COPY ["src/Randomizer.Client/package.json", "src/Randomizer.Client/package-lock.json*", "./"]

# Install dependencies
RUN npm ci

# Copy source code
COPY ["src/Randomizer.Client/", "./"]

# Build the app
RUN npm run build


FROM --platform=$BUILDPLATFORM mcr.microsoft.com/dotnet/sdk:10.0 AS build
ARG configuration=Release
WORKDIR /src
COPY ["src/Randomizer.Api/Randomizer.Api.csproj", "src/Randomizer.Api/"]
COPY ["src/Randomizer.Dal/Randomizer.Dal.csproj", "src/Randomizer.Dal/"]
COPY ["src/Randomizer.Dal.Migrations.Postgresql/Randomizer.Dal.Migrations.Postgresql.csproj", "src/Randomizer.Dal.Migrations.Postgresql/"]
COPY ["src/Randomizer.Dal.Migrations.SqlServer/Randomizer.Dal.Migrations.SqlServer.csproj", "src/Randomizer.Dal.Migrations.SqlServer/"]
RUN dotnet restore "src/Randomizer.Api/Randomizer.Api.csproj"

COPY ["src/Randomizer.Api/", "src/Randomizer.Api/"]
COPY ["src/Randomizer.Dal/", "src/Randomizer.Dal/"]
COPY ["src/Randomizer.Dal.Migrations.Postgresql/", "src/Randomizer.Dal.Migrations.Postgresql/"]
COPY ["src/Randomizer.Dal.Migrations.SqlServer/", "src/Randomizer.Dal.Migrations.SqlServer/"]

WORKDIR "/src/src/Randomizer.Api"

COPY --from=nodebuild ["/Randomizer.Api/wwwroot/react-app", "./wwwroot/"]

RUN dotnet build "Randomizer.Api.csproj" -c $configuration -o /app/build

FROM build AS publish
ARG configuration=Release
RUN dotnet publish "Randomizer.Api.csproj" -c $configuration -o /app/publish /p:UseAppHost=false

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "Randomizer.Api.dll"]
