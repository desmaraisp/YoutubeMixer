FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS base
WORKDIR /app
EXPOSE 5296

ENV ASPNETCORE_URLS=http://+:5296

USER app
FROM --platform=$BUILDPLATFORM mcr.microsoft.com/dotnet/sdk:10.0 AS build
ARG configuration=Release
WORKDIR /src
COPY ["src/Randomizer.Api/Randomizer.Api.csproj", "src/Randomizer.Api/"]
COPY ["src/Randomizer.Dal/Randomizer.Dal.csproj", "src/Randomizer.Dal/"]
COPY ["src/Randomizer.Dal.Migrations.Postgresql/Randomizer.Dal.Migrations.Postgresql.csproj", "src/Randomizer.Dal.Migrations.Postgresql/"]
COPY ["src/Randomizer.Dal.Migrations.SqlServer/Randomizer.Dal.Migrations.SqlServer.csproj", "src/Randomizer.Dal.Migrations.SqlServer/"]
RUN dotnet restore "src/Randomizer.Api/Randomizer.Api.csproj"

COPY ["src/Randomizer.Api/", "src/"]
COPY ["src/Randomizer.Dal/", "src/"]
COPY ["src/Randomizer.Dal.Migrations.Postgresql/", "src/"]
COPY ["src/Randomizer.Dal.Migrations.SqlServer/", "src/"]

WORKDIR "/src/src/Randomizer.Api"
RUN dotnet build "Randomizer.Api.csproj" -c $configuration -o /app/build

FROM build AS publish
ARG configuration=Release
RUN dotnet publish "Randomizer.Api.csproj" -c $configuration -o /app/publish /p:UseAppHost=false

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "Randomizer.Api.dll"]
